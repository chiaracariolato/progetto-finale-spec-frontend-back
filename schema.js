// THIS FILE IS AUTO-GENERATED from types.ts - DO NOT EDIT DIRECTLY
import z from 'zod';


// Schema generated from types.ts Product type
export const ProductSchema = z.object({
  id: z.number().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
  title: z.string({ required_error: "Title is required" }),
  category: z.string({ required_error: "Category is required" }),
  description: z.string(),
  minPlayers: z.number(),
  maxPlayers: z.number(),
  image: z.string(),
  publisher: z.string(),
  releaseYear: z.number(),
  minAge: z.number(),
  playTime: z.number(),
  difficulty: z.enum(["Easy", "Medium", "Difficult"], {
        errorMap: () => ({ message: "Invalid value for 'difficulty'. Expected 'Easy', 'Medium' or 'Difficult'" })
      }),
  price: z.number(),
  rating: z.number(),
}).strict(); // Add strict mode to reject extra properties


export function validateProduct(data) {
  try {
    const result = ProductSchema.parse(data);
    return { valid: true, data: result };
  } catch (error) {
    return { 
      valid: false, 
      errors: error.errors.map(err => ({
        field: err.path.join('.'),
        message: err.message
      }))
    };
  }
}

// Export all validators as a map for dynamic usage
export const validators = {
  "product": validateProduct
};

// Export readonly properties for each type to prevent updates
export const readonlyProperties = {
  "product": []
};
