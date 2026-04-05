import HeaderBox from '@/components/HeaderBox'
import BalanceCard from '@/components/dashboard/BalanceCard'
import ActivityFeed from '@/components/dashboard/ActivityFeed'
import SpendingChart from '@/components/dashboard/SpendingChart'
import AIInsightsPanel from '@/components/dashboard/AIInsightsPanel'
import { getAccount, getAccounts } from '@/lib/actions/bank.actions'
import { getLoggedInUser } from '@/lib/actions/user.actions'

const ControlCenter = async ({ searchParams: { id, page } }: SearchParamProps) => {
  const currentPage = Number(page as string) || 1
  const loggedIn = await getLoggedInUser()
  const accounts = await getAccounts({ userId: loggedIn.$id })

  if (!accounts) return null

  const accountsData = accounts?.data
  const appwriteItemId = (id as string) || accountsData[0]?.appwriteItemId
  const account = await getAccount({ appwriteItemId })

  return (
    <section className="home-content">
      {/* Greeting header */}
      <HeaderBox
        type="greeting"
        title="Good morning,"
        user={loggedIn?.firstName || 'Guest'}
        subtext="Here's a snapshot of your financial world today."
      />

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* LEFT COLUMN — col-span-2 */}
        <div className="xl:col-span-2 flex flex-col gap-5">

          {/* Balance card — full width of left column */}
          <BalanceCard
            accounts={accountsData}
            totalBanks={accounts?.totalBanks}
            totalCurrentBalance={accounts?.totalCurrentBalance}
          />

          {/* Charts */}
          <SpendingChart />

          {/* AI Insights (visible on mobile / when no right col) */}
          <div className="xl:hidden">
            <AIInsightsPanel />
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col gap-5">
          {/* Activity Feed */}
          <ActivityFeed
            transactions={account?.transactions ?? []}
            appwriteItemId={appwriteItemId}
          />

          {/* AI Insights panel (desktop only in right col) */}
          <div className="hidden xl:block">
            <AIInsightsPanel />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ControlCenter