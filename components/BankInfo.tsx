'use client'

import { useSearchParams, useRouter } from "next/navigation"
import { cn, formUrlQuery, formatAmount, getAccountTypeColors } from "@/lib/utils"
import { Landmark } from "lucide-react"

const BankInfo = ({ account, appwriteItemId, type }: BankInfoProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const isActive = appwriteItemId === account?.appwriteItemId

  const handleBankChange = () => {
    const newUrl = formUrlQuery({
      params: searchParams.toString(),
      key: "id",
      value: account?.appwriteItemId,
    })
    router.push(newUrl, { scroll: false })
  }

  return (
    <div
      onClick={handleBankChange}
      className={cn("bank-info cursor-pointer", {
        "border-violet-500/40 shadow-glow-violet": isActive,
        "rounded-xl": type === "card",
      })}
      style={isActive ? { background: 'rgba(124,58,237,0.12)' } : {}}
    >
      <figure className="flex-center size-9 rounded-xl shrink-0"
        style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.25)' }}>
        <Landmark className="size-4 text-violet-400 m-2 min-w-4" />
      </figure>

      <div className="flex w-full flex-1 flex-col justify-center gap-1 min-w-0">
        <div className="bank-info_content">
          <h2 className="text-sm line-clamp-1 flex-1 font-bold text-white">
            {account.name}
          </h2>
          {type === "full" && (
            <p className="text-[11px] rounded-full px-2.5 py-0.5 font-medium capitalize"
              style={{ background: 'rgba(124,58,237,0.15)', color: '#a78bfa', border: '1px solid rgba(124,58,237,0.25)' }}>
              {account.subtype}
            </p>
          )}
        </div>
        <p className="text-sm font-semibold text-white">{formatAmount(account.currentBalance)}</p>
      </div>
    </div>
  )
}

export default BankInfo
