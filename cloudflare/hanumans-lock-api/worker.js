const CMS_ORIGIN = "https://yamawine408.github.io";

const LEASE_SECONDS = 5 * 60;
const MAX_LOCK_SECONDS = 30 * 60;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": CMS_ORIGIN,
      "Vary": "Origin",
    },
  });
}

function validResourceId(value) {
  if (typeof value !== "string" || value.length > 300) return false;
  if (value.includes("..") || value.includes("\\") || value.startsWith("/")) {
    return false;
  }

  // Lock the logical entry, not its language-specific file.
  // Japanese and English translations with the same UUID share one lock.
  return /^(cases|devices):[a-zA-Z0-9_-]+$/.test(value);
}

async function authenticate(request) {
  const header = request.headers.get("Authorization") || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;

  const headers = {
    Authorization: `Bearer ${match[1]}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "HAnumans-Lock-API",
  };

  // Resolve the identity from GitHub, never from browser-supplied fields.
  const userResponse = await fetch("https://api.github.com/user", { headers });
  if (!userResponse.ok) return null;

  const user = await userResponse.json();
  if (!user || !Number.isInteger(user.id) || !user.login) return null;

  // Check the authenticated user's effective permissions on the HAnumans repo.
  const repoResponse = await fetch(
    "https://api.github.com/repos/Yamawine408/hanumans",
    { headers }
  );
  if (!repoResponse.ok) return null;

  const repo = await repoResponse.json();
  const permissions = repo?.permissions;

  // Decap CMS needs push access to publish changes.
  if (!permissions || permissions.push !== true) return null;

  return { id: String(user.id), login: user.login };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      if (origin !== CMS_ORIGIN) return new Response(null, { status: 403 });
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": CMS_ORIGIN,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Authorization, Content-Type",
          "Access-Control-Max-Age": "86400",
          Vary: "Origin",
        },
      });
    }

    if (origin !== CMS_ORIGIN) return json({ error: "Origin not allowed." }, 403);
    if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);

    const routes = ["/lock/acquire", "/lock/renew", "/lock/verify", "/lock/release"];
    if (!routes.includes(url.pathname)) return json({ error: "Not found." }, 404);

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Invalid JSON." }, 400);
    }

    const resourceId = body?.resourceId;
    if (!validResourceId(resourceId)) {
      return json({ error: "Invalid resourceId." }, 400);
    }

    let user;
    try {
      user = await authenticate(request, env);
    } catch {
      return json({ error: "Authentication failed." }, 401);
    }
    if (!user) return json({ error: "Unauthorized." }, 401);

    const now = Math.floor(Date.now() / 1000);

    try {
      if (url.pathname === "/lock/acquire") {
        const token = crypto.randomUUID();
        const acquiredAt = now;
        const maxExpiresAt = now + MAX_LOCK_SECONDS;
        const expiresAt = Math.min(now + LEASE_SECONDS, maxExpiresAt);

        const acquired = await env.DB.prepare(`
          INSERT INTO edit_locks (
            resource_id, owner_id, expires_at, updated_at,
            lock_token, acquired_at, max_expires_at, owner_login
          )
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(resource_id) DO UPDATE SET
            owner_id = excluded.owner_id,
            expires_at = excluded.expires_at,
            updated_at = excluded.updated_at,
            lock_token = excluded.lock_token,
            acquired_at = excluded.acquired_at,
            max_expires_at = excluded.max_expires_at,
            owner_login = excluded.owner_login
          WHERE edit_locks.expires_at <= ?
          RETURNING resource_id
        `).bind(
          resourceId, user.id, expiresAt, now,
          token, acquiredAt, maxExpiresAt, user.login, now
        ).first();

        if (!acquired) {
          const current = await env.DB.prepare(`
            SELECT owner_login, expires_at
            FROM edit_locks
            WHERE resource_id = ?
          `).bind(resourceId).first();

          return json({
            error: "Already locked.",
            owner: current?.owner_login || "another editor",
            expiresAt: current?.expires_at || null,
          }, 409);
        }

        return json({ ok: true, resourceId, token, acquiredAt, expiresAt, maxExpiresAt });
      }

      if (url.pathname === "/lock/renew") {
        const token = body?.token;
        if (typeof token !== "string" || token.length > 100) {
          return json({ error: "Invalid token." }, 400);
        }

        const renewed = await env.DB.prepare(`
          UPDATE edit_locks
          SET expires_at = MIN(?, max_expires_at),
              updated_at = ?
          WHERE resource_id = ?
            AND owner_id = ?
            AND lock_token = ?
            AND expires_at > ?
            AND max_expires_at > ?
          RETURNING expires_at, max_expires_at
        `).bind(
          now + LEASE_SECONDS, now, resourceId, user.id, token, now, now
        ).first();

        if (!renewed) {
          return json({ error: "Lock expired or ownership lost." }, 409);
        }

        return json({
          ok: true,
          expiresAt: renewed.expires_at,
          maxExpiresAt: renewed.max_expires_at,
        });
      }

      if (url.pathname === "/lock/verify") {
        const token = body?.token;
        if (typeof token !== "string" || token.length > 100) {
          return json({ error: "Invalid token." }, 400);
        }

        // Verify ownership and refresh the short lease immediately before save.
        // max_expires_at is never extended, so the 30-minute hard limit remains.
        const verified = await env.DB.prepare(`
          UPDATE edit_locks
          SET expires_at = MIN(?, max_expires_at),
              updated_at = ?
          WHERE resource_id = ?
            AND owner_id = ?
            AND lock_token = ?
            AND expires_at > ?
            AND max_expires_at > ?
          RETURNING expires_at, max_expires_at
        `).bind(
          now + LEASE_SECONDS, now, resourceId, user.id, token, now, now
        ).first();

        if (!verified) {
          return json({ error: "Lock expired or ownership lost; save blocked." }, 409);
        }

        return json({
          ok: true,
          expiresAt: verified.expires_at,
          maxExpiresAt: verified.max_expires_at,
        });
      }

      if (url.pathname === "/lock/release") {
        const token = body?.token;
        if (typeof token !== "string" || token.length > 100) {
          return json({ error: "Invalid token." }, 400);
        }

        await env.DB.prepare(`
          DELETE FROM edit_locks
          WHERE resource_id = ?
            AND owner_id = ?
            AND lock_token = ?
        `).bind(resourceId, user.id, token).run();

        return json({ ok: true });
      }
    } catch (error) {
      // Do not expose database or authentication details to the browser.
      console.error("HAnumans lock API database operation failed.");
      return json({ error: "Database operation failed." }, 500);
    }

    return json({ error: "Not found." }, 404);
  },
};
