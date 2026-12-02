import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const useCases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/use-cases' }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    difficulty: z.enum(['かんたん', 'ふつう', '上級']).optional(),
    requirements: z.array(z.string()).default([]),
    references: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    featured: z.boolean().default(false),
    isTemplate: z.boolean().default(false),
  }),
});

const cases = defineCollection({
  loader: glob({ pattern: '**/cases/**/*.md', base: './content' }),
  schema: z.object({
    case_id: z.string(),
    language: z.enum(['ja', 'en']),
    title: z.string(),
    categories: z.array(z.enum(['lighting', 'sustainability', 'indoor', 'outdoor', 'curtain_blind', 'door', 'garden', 'air_conditioning', 'weather', 'disaster'])).default([]),
    tags: z.array(z.string()).default([]),
    trigger: z.object({ description: z.string(), categories: z.array(z.string()).default([]) }),
    action: z.object({ description: z.string(), categories: z.array(z.string()).default([]) }),
    requirements: z.string().optional(),
    created_by: z.string().optional(),
    created_at: z.string().datetime().optional(),
    updated_by: z.string().optional(),
    updated_at: z.string().datetime().optional(),
    examples: z.array(z.object({
      label: z.string(),
      url: z.string().url(),
      updated_at: z.string().optional(),
      author: z.string().optional(),
      author_url: z.string().url().optional(),
    })).default([]),
    isTemplate: z.boolean().default(false),
  }),
});

const integrationAppSchema = z.object({
  github_url: z.string().url(),
});

const devices = defineCollection({
  loader: glob({ pattern: '**/devices/**/*.md', base: './content' }),
  schema: z.object({
    device_id: z.string(),
    language: z.enum(['ja', 'en']),
    name: z.string(),
    type: z.enum(['sensor', 'actuator', 'integration', 'app']),
    class: z.string().optional(),
    description: z.string(),
    integrations_apps: z.array(integrationAppSchema).default([]),
    references: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    related_device_ids: z.array(z.string()).default([]),
    related_case_ids: z.array(z.string()).default([]),
    created_by: z.string().optional(),
    created_at: z.string().datetime().optional(),
    updated_by: z.string().optional(),
    updated_at: z.string().datetime().optional(),
    isTemplate: z.boolean().default(false),
  }).refine((device) => !!device.class, {
    message: 'Class is required for every Device Type.',
  }),
});

export const collections = { useCases, cases, devices };
