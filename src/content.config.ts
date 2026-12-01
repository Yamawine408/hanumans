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

const devices = defineCollection({
  loader: glob({ pattern: '**/devices/**/*.md', base: './content' }),
  schema: z.object({
    device_id: z.string(),
    language: z.enum(['ja', 'en']),
    name: z.string(),
    description: z.string(),
    category_ids: z.array(z.string()).default([]),
    references: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    related_device_ids: z.array(z.string()).default([]),
    related_case_ids: z.array(z.string()).default([]),
    created_by: z.string().optional(),
    created_at: z.string().datetime().optional(),
    updated_by: z.string().optional(),
    updated_at: z.string().datetime().optional(),
    isTemplate: z.boolean().default(false),
  }),
});

export const collections = { useCases, devices };
