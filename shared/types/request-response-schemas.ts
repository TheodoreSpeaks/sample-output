import { z } from "zod";

export const ErrorResponseSchema = z.object({
  success: z.literal(false),
  error: z.string(),
  statusCode: z.number(),
});

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;

// Map API Types
export const LoadMapRequestSchema = z.object({});

export const LocationSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  lat: z.number(),
  lng: z.number(),
  address: z.string().nullable(),
  created_at: z.date(),
  article_content: z.string().nullable(),
  image_url: z.string().nullable(),
});

export const UserStampSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  location_id: z.string(),
  photo_url: z.string().nullable(),
  visited_at: z.date(),
  created_at: z.date(),
});

export const LoadMapResponseSchema = z.object({
  data: z.object({
    locations: z.array(LocationSchema),
    userStamps: z.array(UserStampSchema),
  }),
});

export const SaveMapRequestSchema = z.object({
  changes: z.array(z.object({
    type: z.string(),
    payload: z.any(),
  })),
});

export const SaveMapResponseSchema = z.object({
  success: z.boolean(),
  processedCount: z.number().optional(),
  // Add your response properties here
});

export type Location = z.infer<typeof LocationSchema>;
export type UserStamp = z.infer<typeof UserStampSchema>;
export type LoadMapRequest = z.infer<typeof LoadMapRequestSchema>;
export type LoadMapResponse = z.infer<typeof LoadMapResponseSchema>;
export type SaveMapRequest = z.infer<typeof SaveMapRequestSchema>;
export type SaveMapResponse = z.infer<typeof SaveMapResponseSchema>;
// Location API Types
export const LoadLocationRequestSchema = z.object({});

export const LoadLocationResponseSchema = z.object({
  data: z.object({
    location: LocationSchema,
    hasVisited: z.boolean(),
    userStamp: UserStampSchema.nullable(),
  }),
});

export const SaveLocationRequestSchema = z.object({
  changes: z.array(z.object({
    type: z.string(),
    payload: z.any(),
  })),
});

export const SaveLocationResponseSchema = z.object({
  success: z.boolean(),
  processedCount: z.number().optional(),
  // Add your response properties here
});

export type LoadLocationRequest = z.infer<typeof LoadLocationRequestSchema>;
export type LoadLocationResponse = z.infer<typeof LoadLocationResponseSchema>;
export type SaveLocationRequest = z.infer<typeof SaveLocationRequestSchema>;
export type SaveLocationResponse = z.infer<typeof SaveLocationResponseSchema>;
// Stamps API Types
export const LoadStampsRequestSchema = z.object({});

export const StampWithLocationSchema = z.object({
  stamp_id: z.string(),
  user_id: z.string(),
  location_id: z.string(),
  photo_url: z.string().nullable(),
  visited_at: z.date(),
  created_at: z.date(),
  name: z.string(),
  description: z.string().nullable(),
  lat: z.number(),
  lng: z.number(),
  address: z.string().nullable(),
  article_content: z.string().nullable(),
  image_url: z.string().nullable(),
});

export const LoadStampsResponseSchema = z.object({
  data: z.object({
    stamps: z.array(StampWithLocationSchema),
    stats: z.object({
      total: z.number(),
      collected: z.number(),
      percentage: z.number(),
    }),
  }),
});

export const SaveStampsRequestSchema = z.object({
  changes: z.array(z.object({
    type: z.string(),
    payload: z.any(),
  })),
});

export const SaveStampsResponseSchema = z.object({
  success: z.boolean(),
  processedCount: z.number().optional(),
  // Add your response properties here
});

export type StampWithLocation = z.infer<typeof StampWithLocationSchema>;
export type LoadStampsRequest = z.infer<typeof LoadStampsRequestSchema>;
export type LoadStampsResponse = z.infer<typeof LoadStampsResponseSchema>;
export type SaveStampsRequest = z.infer<typeof SaveStampsRequestSchema>;
export type SaveStampsResponse = z.infer<typeof SaveStampsResponseSchema>;
// Admin API Types
export const LoadAdminRequestSchema = z.object({});

export const LoadAdminResponseSchema = z.object({
  data: z.any(), // Update this with your specific data schema
  // Add your response properties here
});

export const SaveAdminRequestSchema = z.object({
  changes: z.array(z.object({
    type: z.string(),
    payload: z.any(),
  })),
});

export const SaveAdminResponseSchema = z.object({
  success: z.boolean(),
  processedCount: z.number().optional(),
  // Add your response properties here
});

export type LoadAdminRequest = z.infer<typeof LoadAdminRequestSchema>;
export type LoadAdminResponse = z.infer<typeof LoadAdminResponseSchema>;
export type SaveAdminRequest = z.infer<typeof SaveAdminRequestSchema>;
export type SaveAdminResponse = z.infer<typeof SaveAdminResponseSchema>;