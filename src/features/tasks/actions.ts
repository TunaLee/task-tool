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

// 권한 판정용 최소 필드만 읽는다.
async function loadTaskForAuthz(taskId: string) {
  return prisma.task.findUnique({
    where: { id: taskId },
    select: { id: true, createdById: true, assigneeId: true },
  })
}

// 수정·상태 변경: 등록자 또는 담당자만. (삭제는 등록자만 — deleteTask에서 별도 체크)
function canManageTask(
  user: { id: string },
  task: { createdById: string | null; assigneeId: string | null },
) {
  return user.id === task.createdById || user.id === task.assigneeId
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
  const user = await requireUser()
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

  const existing = await loadTaskForAuthz(taskId)
  if (!existing) {
    return { error: '업무를 찾을 수 없습니다.' }
  }
  if (!canManageTask(user, existing)) {
    return { error: '이 업무를 수정할 권한이 없습니다. 등록자 또는 담당자만 수정할 수 있습니다.' }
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
  const user = await requireUser()
  const parsed = taskStatusSchema.safeParse(formData.get('status'))
  if (!parsed.success) return

  // 등록자/담당자만 상태 변경. 권한 없거나 없는 업무면 조용히 무시(no-op).
  const existing = await loadTaskForAuthz(taskId)
  if (!existing || !canManageTask(user, existing)) return

  await prisma.task.update({
    where: { id: taskId },
    data: { status: parsed.data },
  })

  revalidatePath('/dashboard')
  revalidatePath(`/tasks/${taskId}`)
}

export async function deleteTask(taskId: string, redirectTo: string | undefined, formData: FormData) {
  const user = await requireUser()
  void formData

  // 삭제는 등록자만. 없는 업무거나 권한 없으면 삭제하지 않는다.
  const existing = await loadTaskForAuthz(taskId)
  if (!existing || existing.createdById !== user.id) {
    if (redirectTo) redirect(redirectTo)
    return
  }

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
