import { TaskCard } from '@/features/tasks/components/TaskCard'
import { TaskCreateForm } from '@/features/tasks/components/TaskCreateForm'
import { getDashboardTasks, getTaskUsers } from '@/features/tasks/queries'

export default async function DashboardPage() {
  const [tasks, users] = await Promise.all([getDashboardTasks(), getTaskUsers()])

  const todoCount = tasks.filter((task) => task.status === 'todo').length
  const inProgressCount = tasks.filter((task) => task.status === 'in_progress').length
  const doneCount = tasks.filter((task) => task.status === 'done').length

  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <section className="overflow-hidden rounded-[28px] border border-slate-900/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(232,238,246,0.92))] p-6 shadow-[0_30px_80px_-48px_rgba(15,23,42,0.35)] sm:p-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
              Department Operations
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              부서 공용 업무 보드
            </h1>
            <p className="max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
              새 업무를 등록하고, 진행 상태를 정리하고, 댓글로 맥락을 남기는 내부 운영 보드입니다.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:min-w-[360px]">
            <div className="rounded-2xl border border-slate-900/10 bg-white/90 p-4 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">할 일</p>
              <p className="mt-3 text-3xl font-semibold text-slate-950">{todoCount}</p>
            </div>
            <div className="rounded-2xl border border-slate-900/10 bg-white/90 p-4 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                진행 중
              </p>
              <p className="mt-3 text-3xl font-semibold text-slate-950">{inProgressCount}</p>
            </div>
            <div className="rounded-2xl border border-slate-900/10 bg-slate-950 p-4 text-white shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">완료</p>
              <p className="mt-3 text-3xl font-semibold">{doneCount}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
        <div className="space-y-3">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                Intake
              </p>
              <h2 className="mt-1 text-xl font-semibold text-slate-950">새 업무 등록</h2>
            </div>
          </div>
          <TaskCreateForm users={users} />
        </div>

        <div className="space-y-4">
          <div className="flex flex-col gap-2 rounded-2xl border border-slate-900/10 bg-white/70 px-5 py-4 shadow-sm sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                Queue
              </p>
              <h2 className="mt-1 text-xl font-semibold text-slate-950">업무 목록</h2>
            </div>
            <p className="text-sm text-slate-500">{tasks.length} items</p>
          </div>

          <div className="space-y-4">
            {tasks.length === 0 ? (
              <div className="rounded-[24px] border border-dashed border-slate-300 bg-white/75 px-6 py-12 text-center text-sm text-slate-500 shadow-sm">
                등록된 업무가 없습니다. 왼쪽 패널에서 첫 업무를 추가하세요.
              </div>
            ) : (
              tasks.map((task) => <TaskCard key={task.id} task={task} />)
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
