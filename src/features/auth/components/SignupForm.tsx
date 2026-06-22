'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/Button'
import { FieldError } from '@/components/ui/FieldError'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { signup } from '../actions'

export function SignupForm() {
  const [state, formAction, pending] = useActionState(signup, undefined)

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <Label htmlFor="name">이름</Label>
        <Input id="name" name="name" type="text" autoComplete="name" placeholder="선택 입력" />
        <FieldError messages={state?.fieldErrors?.name} />
      </div>

      <div>
        <Label htmlFor="email">이메일</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
        <FieldError messages={state?.fieldErrors?.email} />
      </div>

      <div>
        <Label htmlFor="password">비밀번호</Label>
        <Input id="password" name="password" type="password" autoComplete="new-password" required />
        <FieldError messages={state?.fieldErrors?.password} />
      </div>

      {state?.error && <p className="text-sm font-medium text-red-700">{state.error}</p>}

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? '계정 생성 중...' : '계정 만들기'}
      </Button>
    </form>
  )
}
