import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { deleteTask } from '@/features/tasks/actions'
import { CommentForm } from '@/features/tasks/components/CommentForm'
import { TaskEditForm } from '@/features/tasks/components/TaskEditForm'
import { getTaskDetail, getTaskUsers } from '@/features/tasks/queries'

type TaskDetailPageProps = {
  params: Promise<{ id: string }>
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

export default async function TaskDetailPage({ params }: TaskDetailPageProps) {
  const { id } = await params
  const [task, users] = await Promise.all([getTaskDetail(id), getTaskUsers()])

  if (!task) notFound()

  const deleteAction = deleteTask.bind(null, task.id, '/dashboard')

  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <section className="rounded-[28px] border border-slate-900/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(234,240,247,0.92))] p-6 shadow-[0_30px_80px_-48px_rgba(15,23,42,0.35)] sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <Link href="/dashboard" className="text-sm font-medium text-blue-700 hover:text-blue-800">
              업무 보드로 돌아가기
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusClassName[task.status]}`}
              >
                {statusLabel[task.status]}
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
                Task detail
              </span>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              {task.title}
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-slate-600">
              업무 내용을 수정하고, 담당자를 바꾸고, 댓글로 진행 맥락을 이어가세요.
            </p>
          </div>

          <form action={deleteAction}>
            <Button className="border border-red-200 bg-red-50 text-red-700 shadow-none hover:bg-red-100">
              업무 삭제
            </Button>
          </form>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_320px]">
        <div className="space-y-6">
          <TaskEditForm task={task} users={users} />

          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-900/10 bg-white/70 px-5 py-4 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Timeline</p>
              <h2 className="mt-1 text-xl font-semibold text-slate-950">댓글 기록</h2>
            </div>

            <CommentForm taskId={task.id} />

            <div className="space-y-3">
              {task.comments.length === 0 ? (
                <div className="rounded-[24px] border border-dashed border-slate-300 bg-white/75 px-6 py-10 text-center text-sm text-slate-500">
                  아직 남겨진 댓글이 없습니다.
                </div>
              ) : (
                task.comments.map((comment, index) => (
                  <article
                    key={comment.id}
                    className="relative overflow-hidden rounded-[22px] border border-slate-900/10 bg-white/86 p-5 shadow-[0_18px_48px_-42px_rgba(15,23,42,0.45)]"
                  >
                    <div className="absolute left-0 top-0 h-full w-1.5 bg-slate-200">
                      <div className="h-16 w-full bg-slate-900/75" />
                    </div>
                    <div className="pl-4">
                      <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {comment.author?.name ?? comment.author?.email ?? '알 수 없음'}
                          </p>
                          <p className="text-xs uppercase tracking-[0.16em] text-slate-400">
                            Entry {String(index + 1).padStart(2, '0')}
                          </p>
                        </div>
                        <time
                          dateTime={comment.createdAt.toISOString()}
                          className="text-sm font-medium text-slate-500"
                        >
                          {comment.createdAt.toLocaleString('ko-KR')}
                        </time>
                      </div>
                      <p className="whitespace-pre-wrap text-sm leading-6 text-slate-700">
                        {comment.body}
                      </p>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-[24px] border border-slate-900/10 bg-white/86 p-6 shadow-[0_20px_60px_-42px_rgba(15,23,42,0.45)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Overview
            </p>
            <h2 className="mt-1 text-xl font-semibold text-slate-950">업무 정보</h2>

            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  상태
                </dt>
                <dd className="mt-2">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusClassName[task.status]}`}
                  >
                    {statusLabel[task.status]}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  담당자
                </dt>
                <dd className="mt-2 text-sm font-medium text-slate-900">
                  {task.assignee?.name ?? task.assignee?.email ?? '미지정'}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  생성자
                </dt>
                <dd className="mt-2 text-sm font-medium text-slate-900">
                  {task.createdBy?.name ?? task.createdBy?.email ?? '알 수 없음'}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  마감일
                </dt>
                <dd className="mt-2 text-sm font-medium text-slate-900">
                  {task.dueDate ? task.dueDate.toLocaleDateString('ko-KR') : '없음'}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  댓글 수
                </dt>
                <dd className="mt-2 text-sm font-medium text-slate-900">{task.comments.length}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </section>
    </main>
  )
}
