import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const dateString = z.preprocess(
  (value) => value instanceof Date ? value.toISOString() : value,
  z.string().datetime(),
);

const cases = defineCollection({
  loader: glob({ pattern: '**/cases/**/*.md', base: './content' }),
  schema: z.object({
    case_id: z.string(),
    language: z.enum(['ja', 'en']),
    title: z.string(),
    categories: z.array(z.enum(['lighting', 'sustainability', 'indoor', 'outdoor', 'curtain_blind', 'door', 'garden', 'air_conditioning', 'weather', 'disaster'])).default([]),
    tags: z.array(z.string()).default([]),
    trigger: z.object({ description: z.string(), device_ids: z.array(z.string()).default([]), categories: z.array(z.string()).default([]) }),
    context: z.array(z.object({
      description: z.string(),
      device_ids: z.array(z.string()).default([]),
      integration_id: z.string().optional(),
    }).refine((item) => !(item.device_ids.length > 0 && item.integration_id), {
      message: 'A Context item cannot reference both a Device and an Integration.',
    })).default([]),
    action: z.object({ description: z.string(), device_ids: z.array(z.string()).default([]), categories: z.array(z.string()).default([]) }),
    created_by: z.string().optional(),
    created_at: dateString.optional(),
    updated_by: z.string().optional(),
    updated_at: dateString.optional(),
    examples: z.array(z.object({
      label: z.string(),
      url: z.string().url(),
      updated_at: dateString.optional(),
      author: z.string().optional(),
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
    translation_of: z.string().optional(),
    language: z.enum(['ja', 'en']),
    name: z.string(),
    type: z.enum(['sensor', 'actuator', 'integration', 'app']),
    class: z.string().optional(),
    description: z.string(),
    integrations_apps: z.array(integrationAppSchema).default([]),
    references: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    related_device_ids: z.array(z.string()).default([]),
    created_by: z.string().optional(),
    created_at: dateString.optional(),
    updated_by: z.string().optional(),
    updated_at: dateString.optional(),
    isTemplate: z.boolean().default(false),
  }).refine((device) => !!device.class, {
    message: 'Class is required for every Device Type.',
  }),
});

export const collections = { cases, devices };
