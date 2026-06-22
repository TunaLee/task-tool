import Link from 'next/link'
import { LoginForm } from '@/features/auth/components/LoginForm'

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-12">
      <section className="grid w-full gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
            Sign in
          </p>
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">업무 보드 로그인</h1>
            <p className="max-w-md text-base leading-7 text-slate-600">
              부서 공용 보드에 접속해 업무를 등록하고, 진행 상태와 댓글 로그를 이어서 관리하세요.
            </p>
          </div>
          <p className="text-sm text-slate-500">
            아직 계정이 없다면{' '}
            <Link href="/signup" className="font-semibold text-blue-700 hover:text-blue-800">
              계정 만들기
            </Link>
          </p>
        </div>

        <div className="rounded-[28px] border border-slate-900/10 bg-white/86 p-6 shadow-[0_28px_80px_-48px_rgba(15,23,42,0.42)] sm:p-8">
          <LoginForm />
        </div>
      </section>
    </main>
  )
}
