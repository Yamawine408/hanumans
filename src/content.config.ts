import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const deviceId = z.preprocess((value) => value === '' || value == null ? undefined : value, z.string().min(1).optional());
const dateString = z.preprocess((value) => value instanceof Date ? value.toISOString() : value, z.string().datetime());
const triggerOrAction = z.object({ description: z.string().min(1), device_id: deviceId });
const contextItem = z.object({ description: z.string().min(1), device_id: deviceId });

const cases = defineCollection({
  loader: glob({ pattern: 'cases/**/*.md', base: './content' }),
  schema: z.object({
    case_id: z.string().uuid(),
    language: z.enum(['ja', 'en']).default('ja'),
    title: z.string().min(1),
    categories: z.array(z.enum(['lighting', 'sustainability', 'indoor', 'outdoor', 'curtain_blind', 'door', 'garden', 'air_conditioning', 'weather', 'disaster'])).default([]),
    tags: z.array(z.string()).default([]),
    trigger: triggerOrAction,
    context: z.array(contextItem),
    action: triggerOrAction,
    paired_trigger: triggerOrAction.optional(),
    paired_context: z.array(contextItem).default([]),
    paired_action: triggerOrAction.optional(),
    created_by: z.string().optional(),
    created_at: dateString.optional(),
    updated_by: z.string().optional(),
    updated_at: dateString.optional(),
    examples: z.array(z.object({ label: z.string(), url: z.string().url(), updated_at: dateString.optional(), author: z.string().optional() })).default([]),
    isTemplate: z.boolean().default(false),
  }).superRefine((data, ctx) => {
    if (data.paired_trigger && !data.paired_action) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['paired_action'], message: 'Paired Action is required when Paired Trigger is set.' });
    }
  }),
});

const devices = defineCollection({
  loader: glob({ pattern: 'devices/**/*.md', base: './content' }),
  schema: z.object({
    device_id: z.string(),
    translation_of: z.string().optional(),
    language: z.enum(['ja', 'en']),
    name: z.string(),
    type: z.enum(['sensor', 'actuator', 'integration', 'app']),
    description: z.string(),
    references: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    related_device_ids: z.array(z.string()).default([]),
    created_by: z.string().optional(),
    created_at: dateString.optional(),
    updated_by: z.string().optional(),
    updated_at: dateString.optional(),
    isTemplate: z.boolean().default(false),
  }),
});

const networks = defineCollection({
  loader: glob({ pattern: 'networks/**/*.md', base: './content' }),
  schema: z.object({
    network_id: z.string().uuid(),
    language: z.enum(['ja', 'en']),
    title: z.string().min(1),
    category: z.string().default('Networks'),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    references: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    created_by: z.string().optional(),
    created_at: dateString.optional(),
    updated_by: z.string().optional(),
    updated_at: dateString.optional(),
    isTemplate: z.boolean().default(false),
  }),
});

export const collections = { cases, devices, networks };
