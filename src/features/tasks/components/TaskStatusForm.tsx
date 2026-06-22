import { Button } from '@/components/ui/Button'
import { updateTaskStatus } from '../actions'

const statusOptions = [
  { value: 'todo', label: '할 일' },
  { value: 'in_progress', label: '진행 중' },
  { value: 'done', label: '완료' },
] as const

export function TaskStatusForm({
  taskId,
  status,
}: {
  taskId: string
  status: 'todo' | 'in_progress' | 'done'
}) {
  const action = updateTaskStatus.bind(null, taskId)

  return (
    <form action={action} className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <select
        name="status"
        defaultValue={status}
        className="min-w-36 rounded-xl border border-slate-300/80 bg-white px-3 py-2 text-sm font-medium text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
      >
        {statusOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <Button type="submit" className="border border-slate-300 bg-white text-slate-900 shadow-sm hover:bg-slate-50">
        상태 저장
      </Button>
    </form>
  )
}
