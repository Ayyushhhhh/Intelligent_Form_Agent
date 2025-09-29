import { z } from "zod";

// Form Document Schema
export const formSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.string(),
  status: z.enum(['processing', 'completed', 'error']),
  uploadedAt: z.string(),
  confidence: z.number().optional(),
  extractedText: z.string().optional(),
  fileData: z.string().optional(),
});

export type Form = z.infer<typeof formSchema>;
export type InsertForm = Omit<Form, 'id' | 'uploadedAt'>;

// Extracted Field Schema
export const extractedFieldSchema = z.object({
  label: z.string(),
  value: z.string(),
  confidence: z.number(),
});

export type ExtractedField = z.infer<typeof extractedFieldSchema>;

// Form Data Schema (Form with extracted fields)
export const formDataSchema = formSchema.extend({
  extractedFields: z.array(extractedFieldSchema).optional(),
  summary: z.object({
    formType: z.string(),
    keyFields: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })),
    dateProcessed: z.string(),
    confidence: z.number(),
  }).optional(),
});

export type FormData = z.infer<typeof formDataSchema>;

// Chat Message Schema
export const chatMessageSchema = z.object({
  id: z.string(),
  role: z.enum(['user', 'assistant']),
  content: z.string(),
  timestamp: z.string(),
  formIds: z.array(z.string()).optional(),
  citations: z.array(z.object({
    formId: z.string(),
    field: z.string(),
  })).optional(),
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;
export type InsertChatMessage = Omit<ChatMessage, 'id' | 'timestamp'>;

// Analysis Insight Schema
export const analysisInsightSchema = z.object({
  title: z.string(),
  description: z.string(),
  type: z.enum(['trend', 'anomaly', 'comparison']),
  confidence: z.number(),
});

export type AnalysisInsight = z.infer<typeof analysisInsightSchema>;

// API Request/Response Schemas
export const uploadFormRequestSchema = z.object({
  fileName: z.string(),
  fileData: z.string(), // base64 encoded file data
});

export const processFormResponseSchema = z.object({
  formId: z.string(),
  status: z.string(),
  message: z.string(),
});

export const chatRequestSchema = z.object({
  message: z.string(),
  formIds: z.array(z.string()),
});

export const chatResponseSchema = z.object({
  message: chatMessageSchema,
});

export const analysisRequestSchema = z.object({
  formIds: z.array(z.string()),
});

export const analysisResponseSchema = z.object({
  insights: z.array(analysisInsightSchema),
});
