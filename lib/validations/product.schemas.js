// lib/validations/product.schemas.js
import { z } from "zod";

export const productFormSchema = z.object({
  id: z.string().optional(), // Include ID for editing
  name: z
    .string()
    .min(1, "Product name is required")
    .min(2, "Product name must be at least 2 characters")
    .max(100, "Product name must be less than 100 characters"),

  description: z.string().optional().nullable(),

  price: z.coerce // Coerce converts string from form to number
    .number({ invalid_type_error: "Price must be a number" })
    .min(0, "Price must be 0 or greater")
    .max(99999999, "Price is too high"),

  image_url: z
    .string()
    .url("Please enter a valid URL")
    .optional()
    .or(z.literal("")),

  category_id: z.string().min(1, "Please select a category"),

  status: z
    .enum(["published", "draft"], {
      errorMap: () => ({ message: "Status must be either published or draft" }),
    })
    .default("draft"),

  // --- ⭐️ NEW FIELDS ADDED HERE ⭐️ ---
  discount: z.coerce // Coerce converts string from form to number
    .number({ invalid_type_error: "Discount must be a number" })
    .min(0, "Discount cannot be negative")
    .default(0)
    .optional(),

  is_bestseller: z.boolean().default(false).optional(),

  is_trending: z.boolean().default(false).optional(),
});
