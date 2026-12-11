import { z } from "zod";

export const productSchema = z.object({
  id: z.number(),
  name: z.string().min(1, "Product name is required"),
  price: z.number().positive("Price must be greater than zero"),
  description: z.string().min(1, "Description is required")
});

export const newProductSchema = productSchema.omit({
  id: true
});
export const zodProductArr = z.array(productSchema);

export type NewProduct = z.infer<typeof productSchema>;

export const idSchema = z.coerce.number().int().positive();
