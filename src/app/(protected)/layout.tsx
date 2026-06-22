import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { logout } from '@/features/auth/actions'
import { getCurrentUser } from '@/features/users/queries'

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-900/10 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Operations Board
            </p>
            <nav className="flex items-center gap-3 text-sm text-slate-600">
              <Link
                href="/dashboard"
                className="rounded-full border border-slate-900/10 bg-white px-3 py-1.5 font-medium text-slate-900 shadow-sm hover:border-slate-900/20"
              >
                업무 보드
              </Link>
              <Link href="/settings" className="px-2 py-1.5 font-medium hover:text-slate-900">
                설정
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-900">{user.name ?? user.email}</p>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
            <form action={logout}>
              <Button className="border border-slate-300 bg-white text-slate-900 shadow-sm hover:bg-slate-50">
                로그아웃
              </Button>
            </form>
          </div>
        </div>
      </header>

      {children}
    </div>
  )
}
