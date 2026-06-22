'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import type { FormState } from '@/lib/forms'
import { getCurrentUser } from '@/features/users/queries'
import { commentSchema, createTaskSchema, taskStatusSchema, updateTaskSchema } from './validation'
import { normalizeTaskInput } from './utils'

async function requireUser() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  return user
}

export async function createTask(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser()
  const parsed = createTaskSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description') || undefined,
    assigneeId: formData.get('assigneeId') || undefined,
    dueDate: formData.get('dueDate') || undefined,
  })

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors }
  }

  const task = await prisma.task.create({
    data: {
      ...normalizeTaskInput(parsed.data),
      createdById: user.id,
    },
  })

  revalidatePath('/dashboard')
  redirect(`/tasks/${task.id}`)
}

export async function updateTask(
  taskId: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireUser()
  const parsed = updateTaskSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description') || undefined,
    assigneeId: formData.get('assigneeId') || undefined,
    dueDate: formData.get('dueDate') || undefined,
    status: formData.get('status'),
  })

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors }
  }

  await prisma.task.update({
    where: { id: taskId },
    data: {
      ...normalizeTaskInput(parsed.data),
      status: parsed.data.status,
    },
  })

  revalidatePath('/dashboard')
  revalidatePath(`/tasks/${taskId}`)
  return { success: '업무를 수정했습니다.' }
}

export async function updateTaskStatus(taskId: string, formData: FormData) {
  await requireUser()
  const parsed = taskStatusSchema.safeParse(formData.get('status'))
  if (!parsed.success) return

  await prisma.task.update({
    where: { id: taskId },
    data: { status: parsed.data },
  })

  revalidatePath('/dashboard')
  revalidatePath(`/tasks/${taskId}`)
}

export async function deleteTask(taskId: string, redirectTo: string | undefined, formData: FormData) {
  await requireUser()
  void formData

  await prisma.task.delete({ where: { id: taskId } })
  revalidatePath('/dashboard')

  if (redirectTo) {
    redirect(redirectTo)
  }
}

export async function addComment(
  taskId: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser()
  const parsed = commentSchema.safeParse({
    body: formData.get('body'),
  })

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors }
  }

  await prisma.comment.create({
    data: {
      taskId,
      authorId: user.id,
      body: parsed.data.body,
    },
  })

  revalidatePath(`/tasks/${taskId}`)
  return { success: '댓글을 남겼습니다.' }
}
