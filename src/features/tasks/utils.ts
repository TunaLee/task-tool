type TaskInput = {
  title: string
  description?: string
  assigneeId?: string
  dueDate?: string
}

type ListTask = {
  status: 'todo' | 'in_progress' | 'done'
  dueDate: Date | null
  createdAt: Date
}

const statusOrder: Record<ListTask['status'], number> = {
  todo: 0,
  in_progress: 1,
  done: 2,
}

export function normalizeTaskInput(input: TaskInput) {
  return {
    title: input.title,
    description: input.description?.trim() ? input.description.trim() : null,
    assigneeId: input.assigneeId?.trim() ? input.assigneeId.trim() : null,
    dueDate: input.dueDate ? new Date(input.dueDate) : null,
  }
}

export function compareTasksForList(a: ListTask, b: ListTask) {
  const statusDiff = statusOrder[a.status] - statusOrder[b.status]
  if (statusDiff !== 0) return statusDiff

  if (a.dueDate && b.dueDate) {
    const dueDateDiff = a.dueDate.getTime() - b.dueDate.getTime()
    if (dueDateDiff !== 0) return dueDateDiff
  } else if (a.dueDate) {
    return -1
  } else if (b.dueDate) {
    return 1
  }

  return b.createdAt.getTime() - a.createdAt.getTime()
}
