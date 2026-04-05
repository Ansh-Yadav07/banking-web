import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { transactionCategoryStyles } from "@/constants"
import {
  cn,
  formatAmount,
  formatDateTime,
  getTransactionStatus,
  removeSpecialCharacters,
} from "@/lib/utils"

const CategoryBadge = ({ category }: CategoryBadgeProps) => {
  const {
    borderColor,
    backgroundColor,
    textColor,
    chipBackgroundColor,
  } =
    transactionCategoryStyles[
    category as keyof typeof transactionCategoryStyles
    ] || transactionCategoryStyles.default

  return (
    <div className={cn('category-badge', borderColor, chipBackgroundColor)}>
      <div className={cn('size-2 rounded-full', backgroundColor)} />
      <p className={cn('text-[11px] font-medium', textColor)}>{category}</p>
    </div>
  )
}

const TransactionsTable = ({ transactions }: TransactionTableProps) => {
  return (
    <div className="rounded-2xl overflow-hidden"
      style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
      <Table>
        <TableHeader>
          <TableRow style={{ background: 'rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            {['Transaction', 'Amount', 'Status', 'Date', 'Channel', 'Category'].map((h) => (
              <TableHead
                key={h}
                className={`px-3 text-xs font-semibold uppercase tracking-wider py-3 ${h === 'Channel' || h === 'Category' ? 'max-md:hidden' : ''}`}
                style={{ color: 'rgba(255,255,255,0.45)' }}
              >
                {h}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((t: Transaction) => {
            const status = getTransactionStatus(new Date(t.date))
            const amount = formatAmount(t.amount)
            const isDebit = t.type === 'debit'
            const isCredit = t.type === 'credit'
            const isNegative = amount[0] === '-'

            return (
              <TableRow
                key={t.id}
                className="transition-all !border-b-0"
                style={{
                  background:
                    isDebit || isNegative
                      ? 'rgba(239,68,68,0.03)'
                      : 'rgba(16,185,129,0.03)',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLTableRowElement).style.background =
                    isDebit || isNegative
                      ? 'rgba(239,68,68,0.07)'
                      : 'rgba(16,185,129,0.07)'
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLTableRowElement).style.background =
                    isDebit || isNegative
                      ? 'rgba(239,68,68,0.03)'
                      : 'rgba(16,185,129,0.03)'
                }}
              >
                {/* Name */}
                <TableCell className="max-w-[220px] pl-3 pr-6 py-3">
                  <h1 className="text-[13px] truncate font-medium text-white">
                    {removeSpecialCharacters(t.name)}
                  </h1>
                </TableCell>

                {/* Amount */}
                <TableCell
                  className={`pl-3 pr-6 py-3 text-sm font-semibold ${isDebit || isNegative ? 'text-red-400' : 'text-emerald-400'
                    }`}
                >
                  {isDebit ? `-${amount}` : isCredit ? amount : amount}
                </TableCell>

                {/* Status */}
                <TableCell className="pl-3 pr-6 py-3">
                  <CategoryBadge category={status} />
                </TableCell>

                {/* Date */}
                <TableCell className="min-w-32 pl-3 pr-6 py-3 text-[12px]"
                  style={{ color: 'rgba(255,255,255,0.55)' }}>
                  {formatDateTime(new Date(t.date)).dateTime}
                </TableCell>

                {/* Channel */}
                <TableCell className="pl-3 pr-6 py-3 capitalize text-[12px] max-md:hidden"
                  style={{ color: 'rgba(255,255,255,0.55)' }}>
                  {t.paymentChannel}
                </TableCell>

                {/* Category */}
                <TableCell className="pl-3 pr-6 py-3 max-md:hidden">
                  <CategoryBadge category={t.category} />
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

export default TransactionsTable