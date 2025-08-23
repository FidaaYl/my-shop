// lib/validations/product.schemas.js
import { z } from "zod";

export const productFormSchema = z.object({
  name: z
    .string()
    .min(1, "Product name is required")
    .min(2, "Product name must be at least 2 characters")
    .max(100, "Product name must be less than 100 characters"),
    
  description: z
    .string()
    .optional()
    .nullable(),
    
  price: z
    .coerce
    .number()
    .min(0, "Price must be 0 or greater")
    .max(999999.99, "Price must be less than $999,999.99"),
    
  image_url: z
    .string()
    .url("Please enter a valid URL")
    .optional()
    .or(z.literal("")),
    
  category_id: z
    .string()
    .min(1, "Please select a category"),
    
  status: z
    .enum(["published", "draft"], {
      errorMap: () => ({ message: "Status must be either published or draft" }),
    })
    .default("draft"),
});