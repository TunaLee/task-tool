import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { deleteTask } from '../actions'
import { TaskStatusForm } from './TaskStatusForm'

type TaskCardProps = {
  task: {
    id: string
    title: string
    description: string | null
    status: 'todo' | 'in_progress' | 'done'
    dueDate: Date | null
    createdAt: Date
    assignee: {
      id: string
      name: string | null
      email: string
    } | null
    createdBy: {
      id: string
      name: string | null
      email: string
    } | null
    _count: {
      comments: number
    }
  }
}

const statusLabel = {
  todo: '할 일',
  in_progress: '진행 중',
  done: '완료',
} as const

const statusClassName = {
  todo: 'bg-slate-100 text-slate-700 ring-slate-200',
  in_progress: 'bg-blue-50 text-blue-700 ring-blue-100',
  done: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
} as const

export function TaskCard({ task }: TaskCardProps) {
  const deleteAction = deleteTask.bind(null, task.id, undefined)

  return (
    <article className="overflow-hidden rounded-[24px] border border-slate-900/10 bg-white/86 shadow-[0_18px_48px_-40px_rgba(15,23,42,0.45)] backdrop-blur">
      <div className="border-b border-slate-900/8 px-5 py-4 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusClassName[task.status]}`}
              >
                {statusLabel[task.status]}
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                {task._count.comments} comments
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-semibold tracking-tight text-slate-950">
                <Link href={`/tasks/${task.id}`} className="hover:text-blue-700">
                  {task.title}
                </Link>
              </h2>
              {task.description && (
                <p className="max-w-2xl text-sm leading-6 text-slate-600">{task.description}</p>
              )}
            </div>
          </div>

          <form action={deleteAction}>
            <Button className="border border-red-200 bg-red-50 text-red-700 shadow-none hover:bg-red-100">
              삭제
            </Button>
          </form>
        </div>
      </div>

      <div className="grid gap-4 px-5 py-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <dl className="grid gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              담당자
            </dt>
            <dd className="mt-2 font-medium text-slate-900">
              {task.assignee?.name ?? task.assignee?.email ?? '미지정'}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              생성자
            </dt>
            <dd className="mt-2 font-medium text-slate-900">
              {task.createdBy?.name ?? task.createdBy?.email ?? '알 수 없음'}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              마감일
            </dt>
            <dd className="mt-2 font-medium text-slate-900">
              {task.dueDate ? task.dueDate.toLocaleDateString('ko-KR') : '없음'}
            </dd>
          </div>
        </dl>

        <TaskStatusForm taskId={task.id} status={task.status} />
      </div>
    </article>
  )
}
