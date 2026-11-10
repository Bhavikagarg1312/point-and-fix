import { z } from 'zod'

export const EditSchema = z.object({
  line: z.number().int().positive(),
  old: z.string().min(1).max(500),
  new: z.string().max(500),
})

export const ProposalSchema = z.object({
  edits: z.array(EditSchema).min(1).max(3),
  reason: z.string().min(1).max(300),
}).strict()