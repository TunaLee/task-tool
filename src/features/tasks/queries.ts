import 'server-only'
import { cache } from 'react'
import { prisma } from '@/lib/prisma'
import { compareTasksForList } from './utils'

const userSelect = {
  id: true,
  name: true,
  email: true,
} as const

export const getTaskUsers = cache(async () => {
  return prisma.user.findMany({
    select: userSelect,
    orderBy: [{ name: 'asc' }, { email: 'asc' }],
  })
})

export const getDashboardTasks = cache(async () => {
  const tasks = await prisma.task.findMany({
    include: {
      assignee: { select: userSelect },
      createdBy: { select: userSelect },
      _count: { select: { comments: true } },
    },
  })

  return tasks.sort(compareTasksForList)
})

export const getTaskDetail = cache(async (taskId: string) => {
  return prisma.task.findUnique({
    where: { id: taskId },
    include: {
      assignee: { select: userSelect },
      createdBy: { select: userSelect },
      comments: {
        include: {
          author: { select: userSelect },
        },
        orderBy: { createdAt: 'asc' },
      },
    },
  })
})
