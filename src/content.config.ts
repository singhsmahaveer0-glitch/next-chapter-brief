import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * One collection, one Markdown file per post.
 *
 * The base fields are shared by every content type; the type-specific blocks
 * (policy / report / research) are optional objects, and a superRefine below
 * enforces that the block matching the declared type is actually present.
 */

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z
    .object({
      title: z.string().min(1),
      summary: z.string().min(20),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),

      type: z.enum(['news-brief', 'editorial', 'policy', 'report', 'research', 'explainer']),

      /* syllabus taxonomy — must match src/data/syllabus.ts */
      gs_paper: z.enum(['gs1', 'gs2', 'gs3', 'gs4', 'essay', 'csat']),
      topics: z.array(z.string()).min(1),
      exam_stage: z.array(z.enum(['prelims', 'mains', 'essay', 'interview'])).min(1),

      tags: z.array(z.string()).default([]),
      language: z.enum(['en', 'hi']),
      author: z.string().optional(),

      featured: z.boolean().default(false),
      sample: z.boolean().default(false),

      /* series membership */
      series: z.string().optional(),
      series_part: z.number().int().positive().optional(),

      sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),

      /* the exam-prep layer, carried inside every post */
      prelims_facts: z.array(z.string()).default([]),
      mains_angle: z.string().optional(),
      questions: z.array(z.object({ q: z.string(), hint: z.string().optional() })).default([]),

      /* Prelims MCQs — the option at index `answer` is correct */
      mcqs: z
        .array(
          z.object({
            q: z.string(),
            options: z.array(z.string()).min(2),
            answer: z.number().int().min(0),
            explanation: z.string().optional(),
          }),
        )
        .default([]),

      /* policy tracker block */
      policy: z
        .object({
          ministry: z.string(),
          status: z.enum(['draft', 'active', 'amended', 'repealed']),
          objectives: z.array(z.string()).default([]),
          features: z.array(z.string()).default([]),
          timeline: z.array(z.object({ date: z.string(), event: z.string() })).default([]),
        })
        .optional(),

      /* reports and indices block */
      report: z
        .object({
          publisher: z.string(),
          india_rank: z.string().optional(),
          findings: z.array(z.string()).default([]),
        })
        .optional(),

      /* research note block */
      research: z
        .object({
          authors: z.array(z.string()).default([]),
          journal: z.string().optional(),
          doi: z.string().optional(),
          findings: z.array(z.string()).default([]),
          limitations: z.array(z.string()).default([]),
          relevance: z.string().optional(),
        })
        .optional(),

      /* editorial block */
      opinion: z.boolean().default(false),
      disclosure: z.string().optional(),

      reading_time: z.number().optional(),
    })
    .superRefine((data, ctx) => {
      const need = (field: 'policy' | 'report' | 'research') => {
        if (!data[field]) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: [field],
            message: `A "${data.type}" post must include the "${field}" block.`,
          });
        }
      };
      if (data.type === 'policy') need('policy');
      if (data.type === 'report') need('report');
      if (data.type === 'research') need('research');

      if (data.opinion && !data.disclosure) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['disclosure'],
          message: 'An opinion piece must carry a disclosure line.',
        });
      }

      data.mcqs.forEach((mcq, index) => {
        if (mcq.answer >= mcq.options.length) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['mcqs', index, 'answer'],
            message: 'The answer index must point at one of the options.',
          });
        }
      });
    }),
});

export const collections = { posts };
