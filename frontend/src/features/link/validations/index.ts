import z from "zod";

export const linkSchema = z.object({
  originalUrl: z
    .url("Please enter a valid URL")
    .refine(
      (url) => url.startsWith("http://") || url.startsWith("https://"),
      "URL must use the http or https protocol",
    ),

  title: z
    .string()
    .min(1, "Title is required")
    .max(100, "Title cannot exceed 100 characters"),

  shortCode: z
    .string()
    .min(6, "Custom alias must be at least 6 characters")
    .max(32, "Custom alias cannot exceed 32 characters")
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      "Custom alias may only contain letters, numbers, hyphens and underscores",
    )
    .optional()
    .or(z.literal("")),
});

export type LinkType = z.infer<typeof linkSchema>;
