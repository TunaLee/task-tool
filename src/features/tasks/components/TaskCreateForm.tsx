'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/Button'
import { FieldError } from '@/components/ui/FieldError'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { createTask } from '../actions'

type UserOption = {
  id: string
  name: string | null
  email: string
}

const fieldClassName =
  'w-full rounded-xl border border-slate-300/80 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10'

export function TaskCreateForm({ users }: { users: UserOption[] }) {
  const [state, formAction, pending] = useActionState(createTask, undefined)

  return (
    <form
      action={formAction}
      className="space-y-5 rounded-[24px] border border-slate-900/10 bg-white/78 p-5 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.35)] backdrop-blur sm:p-6"
    >
      <div>
        <Label htmlFor="title">업무 제목</Label>
        <Input id="title" name="title" type="text" required />
        <FieldError messages={state?.fieldErrors?.title} />
      </div>

      <div>
        <Label htmlFor="description">설명</Label>
        <textarea id="description" name="description" rows={5} className={fieldClassName} />
        <FieldError messages={state?.fieldErrors?.description} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="assigneeId">담당자</Label>
          <select id="assigneeId" name="assigneeId" defaultValue="" className={fieldClassName}>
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
          <Input id="dueDate" name="dueDate" type="date" />
          <FieldError messages={state?.fieldErrors?.dueDate} />
        </div>
      </div>

      {state?.error && <p className="text-sm font-medium text-red-700">{state.error}</p>}

      <Button type="submit" disabled={pending} className="w-full justify-center">
        {pending ? '업무 등록 중...' : '업무 등록'}
      </Button>
    </form>
  )
}
