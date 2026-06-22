import Link from 'next/link'
import { SignupForm } from '@/features/auth/components/SignupForm'

export default function SignupPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-12">
      <section className="grid w-full gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
            Create account
          </p>
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950">계정 만들기</h1>
            <p className="max-w-md text-base leading-7 text-slate-600">
              부서 구성원 계정을 만들어 공용 업무 보드에서 업무, 담당자, 댓글 기록을 함께 관리하세요.
            </p>
          </div>
          <p className="text-sm text-slate-500">
            이미 계정이 있다면{' '}
            <Link href="/login" className="font-semibold text-blue-700 hover:text-blue-800">
              로그인
            </Link>
          </p>
        </div>

        <div className="rounded-[28px] border border-slate-900/10 bg-white/86 p-6 shadow-[0_28px_80px_-48px_rgba(15,23,42,0.42)] sm:p-8">
          <SignupForm />
        </div>
      </section>
    </main>
  )
}
