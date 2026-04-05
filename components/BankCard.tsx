import { formatAmount } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import Copy from './Copy'
import { Zap } from 'lucide-react'

const BankCard = ({ account, userName, showBalance = true }: CreditCardProps) => {
  return (
    <div className="flex flex-col">
      <Link
        href={`/transaction-history/?id=${account.appwriteItemId}`}
        className="bank-card"
      >
        {/* Decorative overlay image */}
        <Image
          src="/icons/lines.png"
          width={316}
          height={190}
          alt="card pattern"
          className="absolute top-0 left-0 opacity-20"
        />

        <div className="bank-card_content">
          <div>
            <h1 className="text-base font-semibold text-white tracking-wide">
              {account.name}
            </h1>
            <p className="font-ibm-plex-serif font-black text-white text-lg">
              {formatAmount(account.currentBalance)}
            </p>
          </div>

          <article className="flex flex-col gap-2">
            <div className="flex justify-between">
              <h1 className="text-xs font-semibold text-white/80">{userName}</h1>
              <h2 className="text-xs font-semibold text-white/60">●● / ●●</h2>
            </div>
            <p className="text-sm font-semibold tracking-[1.4px] text-white/90">
              ●●●● ●●●● ●●●●{' '}
              <span className="text-base text-white">{account?.mask}</span>
            </p>
          </article>
        </div>

        {/* Right side icons */}
        <div className="bank-card_icon">
          {/* Contactless icon replacement */}
          <div className="flex items-center justify-center size-7 rounded-full border-2 border-white/40">
            <Zap className="size-3.5 text-white" />
          </div>
          <Image
            src="/icons/mastercard.svg"
            width={45}
            height={32}
            alt="mastercard"
          />
        </div>
      </Link>

      {showBalance && <Copy title={account?.sharaebleId} />}
    </div>
  )
}

export default BankCard