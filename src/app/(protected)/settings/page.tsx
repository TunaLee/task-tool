import { ChangePasswordForm } from '@/features/users/components/ChangePasswordForm'
import { DeleteAccountButton } from '@/features/users/components/DeleteAccountButton'
import { ProfileForm } from '@/features/users/components/ProfileForm'
import { getCurrentUser } from '@/features/users/queries'

export default async function SettingsPage() {
  const user = await getCurrentUser()

  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <section className="rounded-[28px] border border-slate-900/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(234,240,247,0.92))] p-6 shadow-[0_30px_80px_-48px_rgba(15,23,42,0.35)] sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">Settings</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">계정 설정</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          프로필 이름, 비밀번호, 계정 상태를 여기에서 관리합니다.
          {user ? ` 현재 로그인: ${user.name ?? user.email}` : ''}
        </p>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_1.1fr_0.8fr]">
        <div className="rounded-[24px] border border-slate-900/10 bg-white/86 p-6 shadow-[0_20px_60px_-42px_rgba(15,23,42,0.42)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Profile</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-950">프로필 변경</h2>
          <div className="mt-5">
            <ProfileForm defaultName={user?.name ?? ''} />
          </div>
        </div>

        <div className="rounded-[24px] border border-slate-900/10 bg-white/86 p-6 shadow-[0_20px_60px_-42px_rgba(15,23,42,0.42)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Security</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-950">비밀번호 변경</h2>
          <div className="mt-5">
            <ChangePasswordForm />
          </div>
        </div>

        <div className="rounded-[24px] border border-red-200 bg-red-50/80 p-6 shadow-[0_20px_60px_-42px_rgba(127,29,29,0.28)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-red-500">Danger zone</p>
          <h2 className="mt-1 text-xl font-semibold text-red-950">계정 삭제</h2>
          <p className="mt-3 text-sm leading-6 text-red-800/80">
            계정을 삭제하면 로그인 정보와 연결 데이터가 제거됩니다. 복구할 수 없습니다.
          </p>
          <div className="mt-6">
            <DeleteAccountButton />
          </div>
        </div>
      </section>
    </main>
  )
}
