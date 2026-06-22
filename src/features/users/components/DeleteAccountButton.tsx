'use client'

import { Button } from '@/components/ui/Button'
import { deleteAccount } from '../actions'

export function DeleteAccountButton() {
  return (
    <form
      action={deleteAccount}
      onSubmit={(event) => {
        if (!confirm('정말 계정을 삭제하시겠어요? 이 작업은 되돌릴 수 없습니다.')) {
          event.preventDefault()
        }
      }}
    >
      <Button className="w-full border border-red-200 bg-red-600 text-white hover:bg-red-700">
        계정 삭제
      </Button>
    </form>
  )
}
