import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const deviceId = z.preprocess((value) => value === '' || value == null ? undefined : value, z.string().min(1).optional());
const dateString = z.preprocess((value) => value instanceof Date ? value.toISOString() : value, z.string().datetime());
const triggerOrAction = z.object({ description: z.string().min(1), device_id: deviceId });
const optionalText = z.preprocess((value) => typeof value === 'string' && value.trim() === '' ? undefined : value, z.string().min(1).optional());
const pairedTriggerOrAction = z.object({ description: optionalText, device_id: deviceId });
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
    context: z.array(contextItem).default([]),
    action: triggerOrAction,
    paired_trigger: pairedTriggerOrAction.optional(),
    paired_context: z.array(contextItem).default([]),
    paired_action: pairedTriggerOrAction.optional(),
    created_by: z.string().optional(),
    created_at: dateString.optional(),
    updated_by: z.string().optional(),
    updated_at: dateString.optional(),
    examples: z.array(z.object({ label: z.string(), url: z.string().url(), updated_at: dateString.optional(), author: z.string().optional() })).default([]),
    isTemplate: z.boolean().default(false),
  }).superRefine((data, ctx) => {
    const hasPairedTrigger = Boolean(data.paired_trigger?.description || data.paired_trigger?.device_id);
    const hasPairedAction = Boolean(data.paired_action?.description || data.paired_action?.device_id);

    if (hasPairedTrigger) {
      if (!data.paired_trigger?.description) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['paired_trigger', 'description'], message: 'Description is required when Paired Trigger is used.' });
      }
      if (!data.paired_trigger?.device_id) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['paired_trigger', 'device_id'], message: 'Device is required when Paired Trigger is used.' });
      }
      if (!hasPairedAction) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['paired_action'], message: 'Paired Action is required when Paired Trigger is set.' });
      }
    }

    if (hasPairedAction) {
      if (!data.paired_action?.description) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['paired_action', 'description'], message: 'Description is required when Paired Action is used.' });
      }
      if (!data.paired_action?.device_id) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['paired_action', 'device_id'], message: 'Actuator device is required when Paired Action is used.' });
      }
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
    type: z.enum(['sensor', 'actuator', 'integration', 'app', 'ha_builtin']),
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


export const collections = { cases, devices };
