import { z } from 'zod'

export const taskStatusSchema = z.enum(['todo', 'in_progress', 'done'])

const dueDateSchema = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? value : undefined))
  .refine((value) => !value || !Number.isNaN(Date.parse(value)), {
    message: '올바른 마감일을 입력하세요.',
  })

const baseTaskSchema = z.object({
  title: z.string().trim().min(1, '업무 제목을 입력하세요.').max(120, '업무 제목이 너무 깁니다.'),
  description: z.string().trim().max(2000, '설명이 너무 깁니다.').optional(),
  assigneeId: z.string().trim().optional(),
  dueDate: dueDateSchema,
})

export const createTaskSchema = baseTaskSchema

export const updateTaskSchema = baseTaskSchema.extend({
  status: taskStatusSchema,
})

export const commentSchema = z.object({
  body: z.string().trim().min(1, '댓글 내용을 입력하세요.').max(1000, '댓글이 너무 깁니다.'),
})
