// ============================================
// ZENSYNC MOCK BACKEND — lib/mockBackend.ts
// Async API simulation with realistic delays
// ============================================

import {
    mockTransactions,
    monthlyExpensesRaw,
    savingsTips,
    type MockTransaction,
    type Category,
} from './mockData'

// ---- Helpers ----
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

function getMonth(dateStr: string) {
    return dateStr.slice(0, 7) // "YYYY-MM"
}

function currentMonth() {
    return new Date().toISOString().slice(0, 7)
}

function previousMonth() {
    const d = new Date()
    d.setMonth(d.getMonth() - 1)
    return d.toISOString().slice(0, 7)
}

// =====================================================================
// 1. fetchTransactions — returns paginated + filterable transactions
// =====================================================================
export interface FetchOptions {
    category?: Category | 'All'
    search?: string
    limit?: number
}

export const fetchTransactions = async (opts: FetchOptions = {}): Promise<MockTransaction[]> => {
    await delay(400)
    let results = [...mockTransactions]

    if (opts.category && opts.category !== 'All') {
        results = results.filter((t) => t.category === opts.category)
    }

    if (opts.search) {
        const q = opts.search.toLowerCase()
        results = results.filter(
            (t) =>
                t.name.toLowerCase().includes(q) ||
                t.merchant.toLowerCase().includes(q) ||
                t.category.toLowerCase().includes(q)
        )
    }

    if (opts.limit) results = results.slice(0, opts.limit)
    return results
}

// =====================================================================
// 2. getMonthlyStats — bar chart data (6 months)
// =====================================================================
export interface MonthStat {
    month: string
    expenses: number
    income: number
    savings: number
}

export const getMonthlyStats = async (): Promise<MonthStat[]> => {
    await delay(300)
    return monthlyExpensesRaw.map((row) => ({
        ...row,
        savings: row.income - row.expenses,
    }))
}

// =====================================================================
// 3. getCategoryBreakdown — pie chart
// =====================================================================
export interface CategoryBreakdown {
    category: Category
    total: number
    percentage: number
    count: number
}

export const getCategoryBreakdown = async (monthFilter?: string): Promise<CategoryBreakdown[]> => {
    await delay(350)

    const debits = mockTransactions.filter(
        (t) =>
            t.type === 'debit' &&
            (monthFilter ? getMonth(t.date) === monthFilter : true)
    )

    const map: Record<string, { total: number; count: number }> = {}
    for (const t of debits) {
        if (!map[t.category]) map[t.category] = { total: 0, count: 0 }
        map[t.category].total += t.amount
        map[t.category].count++
    }

    const grandTotal = Object.values(map).reduce((sum, v) => sum + v.total, 0)

    return Object.entries(map)
        .map(([category, { total, count }]) => ({
            category: category as Category,
            total,
            count,
            percentage: Math.round((total / grandTotal) * 100),
        }))
        .sort((a, b) => b.total - a.total)
}

// =====================================================================
// 4. getDashboardSummary — top stat cards
// =====================================================================
export interface DashboardSummary {
    totalBalance: number
    monthlyIncome: number
    monthlyExpenses: number
    monthlySavings: number
    totalTransactions: number
    balanceChange: number // % vs prev month
}

export const getDashboardSummary = async (): Promise<DashboardSummary> => {
    await delay(300)

    const currM = currentMonth()
    const prevM = previousMonth()

    const currTxns = mockTransactions.filter((t) => getMonth(t.date) === currM)
    const prevTxns = mockTransactions.filter((t) => getMonth(t.date) === prevM)

    const monthlyIncome = currTxns.filter((t) => t.type === 'credit').reduce((s, t) => s + t.amount, 0)
    const monthlyExpenses = currTxns.filter((t) => t.type === 'debit').reduce((s, t) => s + t.amount, 0)

    const prevExpenses = prevTxns.filter((t) => t.type === 'debit').reduce((s, t) => s + t.amount, 0)
    const balanceChange = prevExpenses > 0 ? Math.round(((monthlyExpenses - prevExpenses) / prevExpenses) * 100) : 0

    return {
        totalBalance: 284350,
        monthlyIncome,
        monthlyExpenses,
        monthlySavings: monthlyIncome - monthlyExpenses,
        totalTransactions: currTxns.length,
        balanceChange,
    }
}

// =====================================================================
// 5. getAIInsights — rule-based analytics
// =====================================================================
export interface AIInsight {
    id: string
    type: 'warning' | 'positive' | 'tip' | 'info'
    title: string
    description: string
    metric?: string
    icon: 'trending-up' | 'trending-down' | 'lightbulb' | 'shield' | 'zap'
}

export const getAIInsights = async (): Promise<AIInsight[]> => {
    await delay(500)

    const currM = currentMonth()
    const prevM = previousMonth()

    const insights: AIInsight[] = []

    // --- Get category breakdowns for current & previous month ---
    const currDebits = mockTransactions.filter((t) => t.type === 'debit' && getMonth(t.date) === currM)
    const prevDebits = mockTransactions.filter((t) => t.type === 'debit' && getMonth(t.date) === prevM)

    const sumByCategory = (txns: MockTransaction[]) => {
        const map: Record<string, number> = {}
        txns.forEach((t) => { map[t.category] = (map[t.category] || 0) + t.amount })
        return map
    }

    const currCats = sumByCategory(currDebits)
    const prevCats = sumByCategory(prevDebits)

    // 1. Highest spending category
    const topCat = Object.entries(currCats).sort((a, b) => b[1] - a[1])[0]
    if (topCat) {
        insights.push({
            id: 'i001',
            type: 'info',
            title: `Top Spend: ${topCat[0]}`,
            description: `${topCat[0]} is your highest spending category this month at ₹${topCat[1].toLocaleString('en-IN')}.`,
            metric: `₹${topCat[1].toLocaleString('en-IN')}`,
            icon: 'zap',
        })
    }

    // 2. Category comparison (current vs previous)
    for (const [cat, currAmt] of Object.entries(currCats)) {
        const prevAmt = prevCats[cat] || 0
        if (prevAmt === 0) continue
        const pct = Math.round(((currAmt - prevAmt) / prevAmt) * 100)

        if (pct >= 25) {
            insights.push({
                id: `i-up-${cat}`,
                type: 'warning',
                title: `${cat} up ${pct}%`,
                description: `You spent ${pct}% more on ${cat} than last month (₹${currAmt.toLocaleString('en-IN')} vs ₹${prevAmt.toLocaleString('en-IN')}).`,
                metric: `+${pct}%`,
                icon: 'trending-up',
            })
        } else if (pct <= -20) {
            insights.push({
                id: `i-down-${cat}`,
                type: 'positive',
                title: `${cat} down ${Math.abs(pct)}%`,
                description: `Great job! Your ${cat} spending fell by ${Math.abs(pct)}% vs last month. You saved ₹${(prevAmt - currAmt).toLocaleString('en-IN')}.`,
                metric: `${pct}%`,
                icon: 'trending-down',
            })
        }
    }

    // 3. Savings tip (rotating)
    const tipIndex = new Date().getDate() % savingsTips.length
    insights.push({
        id: 'i-tip',
        type: 'tip',
        title: 'Savings Tip',
        description: savingsTips[tipIndex],
        icon: 'lightbulb',
    })

    // 4. Savings rate for the month
    const currIncome = mockTransactions
        .filter((t) => t.type === 'credit' && getMonth(t.date) === currM)
        .reduce((s, t) => s + t.amount, 0)

    const totalExpenses = currDebits.reduce((s, t) => s + t.amount, 0)
    const savingsRate = currIncome > 0 ? Math.round(((currIncome - totalExpenses) / currIncome) * 100) : 0

    insights.push({
        id: 'i-savings',
        type: savingsRate >= 30 ? 'positive' : 'info',
        title: `Savings Rate: ${savingsRate}%`,
        description:
            savingsRate >= 30
                ? `Excellent! You\'re saving ${savingsRate}% of your income this month. Keep it up!`
                : `Your savings rate is ${savingsRate}%. Aim for 30%+ to build long-term wealth.`,
        metric: `${savingsRate}%`,
        icon: 'shield',
    })

    return insights.slice(0, 5)
}
