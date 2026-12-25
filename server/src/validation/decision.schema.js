import { z } from "zod";

const criterion = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1, "Criterion name is required"),
  weight: z.number().min(0).max(10),
});

const option = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1, "Option name is required"),
  scores: z.record(z.string(), z.number().min(1).max(10)),
});

export const decisionSchema = z
  .object({
    title: z.string().trim().min(1, "Title is required").max(120),
    criteria: z.array(criterion).min(1, "Add at least 1 criterion"),
    options: z.array(option).min(2, "Add at least 2 options"),
  })
  .superRefine((data, ctx) => {
    const totalWeight = data.criteria.reduce((sum, c) => sum + c.weight, 0);
    if (totalWeight <= 0) {
      ctx.addIssue({
        code: "custom",
        path: ["criteria"],
        message: "At least one weight must be above 0",
      });
    }

    for (const o of data.options) {
      for (const c of data.criteria) {
        if (o.scores[c.id] === undefined) {
          ctx.addIssue({
            code: "custom",
            path: ["options"],
            message: `${o.name} is missing a score for ${c.name}`,
          });
        }
      }
    }
  });
