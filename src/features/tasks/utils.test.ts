import { describe, expect, it } from 'vitest'
import { compareTasksForList, normalizeTaskInput } from './utils'

describe('normalizeTaskInput', () => {
  it('turns empty optional fields into null', () => {
    const result = normalizeTaskInput({
      title: 'Prepare weekly report',
      description: '',
      assigneeId: '',
      dueDate: undefined,
    })

    expect(result).toEqual({
      title: 'Prepare weekly report',
      description: null,
      assigneeId: null,
      dueDate: null,
    })
  })

  it('turns dueDate strings into Date objects', () => {
    const result = normalizeTaskInput({
      title: 'Prepare weekly report',
      description: 'Collect updates from the team',
      assigneeId: 'user_123',
      dueDate: '2026-06-30',
    })

    expect(result.title).toBe('Prepare weekly report')
    expect(result.description).toBe('Collect updates from the team')
    expect(result.assigneeId).toBe('user_123')
    expect(result.dueDate).toBeInstanceOf(Date)
    expect(result.dueDate?.toISOString()).toContain('2026-06-30')
  })
})

describe('compareTasksForList', () => {
  it('sorts by status, then due date, then newest createdAt first', () => {
    const tasks = ([
      {
        id: 'done',
        status: 'done',
        dueDate: null,
        createdAt: new Date('2026-06-01T00:00:00Z'),
      },
      {
        id: 'todo-late',
        status: 'todo',
        dueDate: new Date('2026-07-02T00:00:00Z'),
        createdAt: new Date('2026-06-01T00:00:00Z'),
      },
      {
        id: 'todo-soon',
        status: 'todo',
        dueDate: new Date('2026-06-25T00:00:00Z'),
        createdAt: new Date('2026-06-01T00:00:00Z'),
      },
      {
        id: 'todo-newer',
        status: 'todo',
        dueDate: null,
        createdAt: new Date('2026-06-03T00:00:00Z'),
      },
      {
        id: 'todo-older',
        status: 'todo',
        dueDate: null,
        createdAt: new Date('2026-06-02T00:00:00Z'),
      },
      {
        id: 'progress',
        status: 'in_progress',
        dueDate: null,
        createdAt: new Date('2026-06-01T00:00:00Z'),
      },
    ] as const)

    const sorted = [...tasks].sort(compareTasksForList)

    expect(sorted.map((task) => task.id)).toEqual([
      'todo-soon',
      'todo-late',
      'todo-newer',
      'todo-older',
      'progress',
      'done',
    ])
  })
})
