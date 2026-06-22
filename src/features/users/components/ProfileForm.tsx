'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/Button'
import { FieldError } from '@/components/ui/FieldError'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { updateProfile } from '../actions'

export function ProfileForm({ defaultName }: { defaultName: string }) {
  const [state, formAction, pending] = useActionState(updateProfile, undefined)

  return (
    <form action={formAction} className="space-y-5">
      {state?.success && <p className="text-sm font-medium text-emerald-700">{state.success}</p>}

      <div>
        <Label htmlFor="name">표시 이름</Label>
        <Input id="name" name="name" type="text" defaultValue={defaultName} />
        <FieldError messages={state?.fieldErrors?.name} />
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? '저장 중...' : '프로필 저장'}
      </Button>
    </form>
  )
}
