'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/Button'
import { FieldError } from '@/components/ui/FieldError'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { updateTask } from '../actions'

type UserOption = {
  id: string
  name: string | null
  email: string
}

type TaskEditFormProps = {
  task: {
    id: string
    title: string
    description: string | null
    status: 'todo' | 'in_progress' | 'done'
    assigneeId: string | null
    dueDate: Date | null
  }
  users: UserOption[]
}

const fieldClassName =
  'w-full rounded-xl border border-slate-300/80 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10'

export function TaskEditForm({ task, users }: TaskEditFormProps) {
  const updateTaskAction = updateTask.bind(null, task.id)
  const [state, formAction, pending] = useActionState(updateTaskAction, undefined)

  return (
    <form
      action={formAction}
      className="space-y-5 rounded-[24px] border border-slate-900/10 bg-white/86 p-6 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.4)]"
    >
      <div className="flex flex-col gap-2 border-b border-slate-900/8 pb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Editor</p>
        <h2 className="text-xl font-semibold text-slate-950">업무 정보 수정</h2>
      </div>

      {state?.success && <p className="text-sm font-medium text-emerald-700">{state.success}</p>}
      {state?.error && <p className="text-sm font-medium text-red-700">{state.error}</p>}

      <div>
        <Label htmlFor="title">업무 제목</Label>
        <Input id="title" name="title" type="text" defaultValue={task.title} required />
        <FieldError messages={state?.fieldErrors?.title} />
      </div>

      <div>
        <Label htmlFor="description">설명</Label>
        <textarea
          id="description"
          name="description"
          rows={6}
          defaultValue={task.description ?? ''}
          className={fieldClassName}
        />
        <FieldError messages={state?.fieldErrors?.description} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="status">상태</Label>
          <select id="status" name="status" defaultValue={task.status} className={fieldClassName}>
            <option value="todo">할 일</option>
            <option value="in_progress">진행 중</option>
            <option value="done">완료</option>
          </select>
          <FieldError messages={state?.fieldErrors?.status} />
        </div>

        <div>
          <Label htmlFor="assigneeId">담당자</Label>
          <select
            id="assigneeId"
            name="assigneeId"
            defaultValue={task.assigneeId ?? ''}
            className={fieldClassName}
          >
            <option value="">미지정</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name ?? user.email}
              </option>
            ))}
          </select>
          <FieldError messages={state?.fieldErrors?.assigneeId} />
        </div>

        <div>
          <Label htmlFor="dueDate">마감일</Label>
          <Input
            id="dueDate"
            name="dueDate"
            type="date"
            defaultValue={task.dueDate ? task.dueDate.toISOString().slice(0, 10) : ''}
          />
          <FieldError messages={state?.fieldErrors?.dueDate} />
        </div>
      </div>

      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? '저장 중...' : '변경 저장'}
      </Button>
    </form>
  )
}
