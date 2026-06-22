import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { getCurrentUser } from '@/features/users/queries'

export default async function HomePage() {
  const user = await getCurrentUser()

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-12">
      <section className="grid w-full gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
            Internal Task Suite
          </p>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              부서 운영을 정리하는 공용 업무 보드
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-600">
              업무 등록, 상태 관리, 담당자 배정, 댓글 기반 진행 로그까지 한 화면 흐름으로 정리한
              내부 업무 관리 웹앱입니다.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {user ? (
              <Link href="/dashboard">
                <Button className="px-5">업무 보드 열기</Button>
              </Link>
            ) : (
              <>
                <Link href="/login">
                  <Button className="px-5">로그인</Button>
                </Link>
                <Link href="/signup">
                  <Button className="border border-slate-300 bg-white text-slate-900 shadow-sm hover:bg-slate-50">
                    계정 만들기
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-[28px] border border-slate-900/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.98),rgba(232,238,246,0.92))] p-6 shadow-[0_28px_80px_-48px_rgba(15,23,42,0.38)]">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-950">오늘의 운영 현황</p>
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                Live
              </span>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-slate-900/8 bg-white/90 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  할 일
                </p>
                <p className="mt-2 text-3xl font-semibold text-slate-950">12</p>
              </div>
              <div className="rounded-2xl border border-slate-900/8 bg-white/90 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  진행 중
                </p>
                <p className="mt-2 text-3xl font-semibold text-slate-950">5</p>
              </div>
              <div className="rounded-2xl border border-slate-900/8 bg-slate-950 p-4 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                  완료
                </p>
                <p className="mt-2 text-3xl font-semibold">21</p>
              </div>
            </div>
          </div>

          <div className="rounded-[24px] border border-slate-900/10 bg-white/78 p-5 shadow-[0_20px_50px_-42px_rgba(15,23,42,0.4)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              Why this works
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
              <li>업무 추가부터 상태 변경까지 한 흐름으로 처리</li>
              <li>담당자와 생성자를 분리해 책임 추적 가능</li>
              <li>댓글을 작업 로그로 남겨 핸드오프 맥락 유지</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
