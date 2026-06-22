'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/Button'
import { FieldError } from '@/components/ui/FieldError'
import { Label } from '@/components/ui/Label'
import { addComment } from '../actions'

export function CommentForm({ taskId }: { taskId: string }) {
  const commentAction = addComment.bind(null, taskId)
  const [state, formAction, pending] = useActionState(commentAction, undefined)

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-[24px] border border-slate-900/10 bg-white/86 p-5 shadow-[0_20px_50px_-42px_rgba(15,23,42,0.45)]"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">Notes</p>
          <h3 className="mt-1 text-lg font-semibold text-slate-950">작업 로그 남기기</h3>
        </div>
      </div>

      {state?.success && <p className="text-sm font-medium text-emerald-700">{state.success}</p>}
      {state?.error && <p className="text-sm font-medium text-red-700">{state.error}</p>}

      <div>
        <Label htmlFor="body">댓글</Label>
        <textarea
          id="body"
          name="body"
          rows={4}
          className="w-full rounded-xl border border-slate-300/80 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          required
        />
        <FieldError messages={state?.fieldErrors?.body} />
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? '댓글 저장 중...' : '댓글 저장'}
      </Button>
    </form>
  )
}
