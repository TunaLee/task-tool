import { describe, expect, it } from 'vitest'
import { commentSchema, createTaskSchema, updateTaskSchema } from './validation'

describe('createTaskSchema', () => {
  it('accepts minimal valid task input', () => {
    const result = createTaskSchema.safeParse({
      title: 'Prepare weekly report',
      description: 'Collect updates from the team',
      assigneeId: 'user_123',
      dueDate: '2026-06-30',
    })

    expect(result.success).toBe(true)
  })

  it('rejects blank title', () => {
    const result = createTaskSchema.safeParse({
      title: '   ',
      description: '',
      assigneeId: '',
      dueDate: '',
    })

    expect(result.success).toBe(false)
  })
})

describe('updateTaskSchema', () => {
  it('accepts valid status values', () => {
    const result = updateTaskSchema.safeParse({
      title: 'Prepare weekly report',
      description: 'Collect updates from the team',
      assigneeId: 'user_123',
      dueDate: '2026-06-30',
      status: 'in_progress',
    })

    expect(result.success).toBe(true)
  })

  it('rejects unknown status values', () => {
    const result = updateTaskSchema.safeParse({
      title: 'Prepare weekly report',
      description: 'Collect updates from the team',
      assigneeId: 'user_123',
      dueDate: '2026-06-30',
      status: 'blocked',
    })

    expect(result.success).toBe(false)
  })
})

describe('commentSchema', () => {
  it('rejects empty comments', () => {
    const result = commentSchema.safeParse({ body: '   ' })

    expect(result.success).toBe(false)
  })

  it('accepts comment body', () => {
    const result = commentSchema.safeParse({ body: 'Need approval from finance.' })

    expect(result.success).toBe(true)
  })
})
