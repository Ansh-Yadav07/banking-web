// ============================================
// ZENSYNC MOCK DATA — lib/mockData.ts
// All mock transactions and datasets
// ============================================

export type Category = 'Food' | 'Shopping' | 'Bills' | 'Travel' | 'Income' | 'Entertainment' | 'Health'
export type TransactionType = 'debit' | 'credit'

export interface MockTransaction {
    id: string
    name: string
    amount: number
    category: Category
    date: string        // ISO string
    type: TransactionType
    merchant: string
    paymentMethod: 'card' | 'transfer' | 'upi' | 'cash'
    status: 'success' | 'processing' | 'failed'
}

export const mockTransactions: MockTransaction[] = [
    // April 2026
    { id: 't001', name: 'Swiggy Food Order', amount: 485, category: 'Food', date: '2026-04-05', type: 'debit', merchant: 'Swiggy', paymentMethod: 'card', status: 'success' },
    { id: 't002', name: 'Amazon Shopping', amount: 2340, category: 'Shopping', date: '2026-04-04', type: 'debit', merchant: 'Amazon', paymentMethod: 'card', status: 'success' },
    { id: 't003', name: 'Salary Credit', amount: 75000, category: 'Income', date: '2026-04-01', type: 'credit', merchant: 'Employer Corp', paymentMethod: 'transfer', status: 'success' },
    { id: 't004', name: 'Netflix Subscription', amount: 649, category: 'Entertainment', date: '2026-04-03', type: 'debit', merchant: 'Netflix', paymentMethod: 'card', status: 'success' },
    { id: 't005', name: 'Electricity Bill', amount: 1820, category: 'Bills', date: '2026-04-02', type: 'debit', merchant: 'City Power', paymentMethod: 'upi', status: 'success' },
    { id: 't006', name: 'Zomato Delivery', amount: 320, category: 'Food', date: '2026-04-05', type: 'debit', merchant: 'Zomato', paymentMethod: 'upi', status: 'success' },
    { id: 't007', name: 'Uber Ride', amount: 250, category: 'Travel', date: '2026-04-04', type: 'debit', merchant: 'Uber', paymentMethod: 'card', status: 'success' },
    { id: 't008', name: 'Apollo Pharmacy', amount: 890, category: 'Health', date: '2026-04-03', type: 'debit', merchant: 'Apollo', paymentMethod: 'card', status: 'success' },
    { id: 't009', name: 'Myntra Order', amount: 1560, category: 'Shopping', date: '2026-04-02', type: 'debit', merchant: 'Myntra', paymentMethod: 'card', status: 'processing' },
    { id: 't010', name: 'IndiGo Flights', amount: 4200, category: 'Travel', date: '2026-04-01', type: 'debit', merchant: 'IndiGo', paymentMethod: 'card', status: 'success' },

    // March 2026
    { id: 't011', name: 'McDonald\'s', amount: 340, category: 'Food', date: '2026-03-28', type: 'debit', merchant: 'McDonald\'s', paymentMethod: 'upi', status: 'success' },
    { id: 't012', name: 'Salary Credit', amount: 75000, category: 'Income', date: '2026-03-01', type: 'credit', merchant: 'Employer Corp', paymentMethod: 'transfer', status: 'success' },
    { id: 't013', name: 'Freelance Payment', amount: 15000, category: 'Income', date: '2026-03-15', type: 'credit', merchant: 'Client XYZ', paymentMethod: 'transfer', status: 'success' },
    { id: 't014', name: 'Flipkart Big Sale', amount: 5600, category: 'Shopping', date: '2026-03-20', type: 'debit', merchant: 'Flipkart', paymentMethod: 'card', status: 'success' },
    { id: 't015', name: 'Gas Bill', amount: 780, category: 'Bills', date: '2026-03-18', type: 'debit', merchant: 'Mahanagar Gas', paymentMethod: 'upi', status: 'success' },
    { id: 't016', name: 'Internet Bill', amount: 999, category: 'Bills', date: '2026-03-10', type: 'debit', merchant: 'Jio Fiber', paymentMethod: 'card', status: 'success' },
    { id: 't017', name: 'Starbucks Coffee', amount: 450, category: 'Food', date: '2026-03-25', type: 'debit', merchant: 'Starbucks', paymentMethod: 'card', status: 'success' },
    { id: 't018', name: 'OLA Cab', amount: 180, category: 'Travel', date: '2026-03-22', type: 'debit', merchant: 'OLA', paymentMethod: 'upi', status: 'success' },
    { id: 't019', name: 'Spotify Premium', amount: 119, category: 'Entertainment', date: '2026-03-05', type: 'debit', merchant: 'Spotify', paymentMethod: 'card', status: 'success' },
    { id: 't020', name: 'Gym Membership', amount: 2500, category: 'Health', date: '2026-03-01', type: 'debit', merchant: 'Gold\'s Gym', paymentMethod: 'card', status: 'success' },
    { id: 't021', name: 'Pizza Hut', amount: 620, category: 'Food', date: '2026-03-14', type: 'debit', merchant: 'Pizza Hut', paymentMethod: 'upi', status: 'success' },
    { id: 't022', name: 'Train Ticket', amount: 860, category: 'Travel', date: '2026-03-08', type: 'debit', merchant: 'IRCTC', paymentMethod: 'card', status: 'success' },
    { id: 't023', name: 'Amazon Order', amount: 1200, category: 'Shopping', date: '2026-03-12', type: 'debit', merchant: 'Amazon', paymentMethod: 'card', status: 'success' },

    // February 2026
    { id: 't024', name: 'Salary Credit', amount: 75000, category: 'Income', date: '2026-02-01', type: 'credit', merchant: 'Employer Corp', paymentMethod: 'transfer', status: 'success' },
    { id: 't025', name: 'Domino\'s Pizza', amount: 540, category: 'Food', date: '2026-02-14', type: 'debit', merchant: 'Domino\'s', paymentMethod: 'upi', status: 'success' },
    { id: 't026', name: 'Electricity Bill', amount: 1650, category: 'Bills', date: '2026-02-10', type: 'debit', merchant: 'City Power', paymentMethod: 'upi', status: 'success' },
    { id: 't027', name: 'Nykaa Shopping', amount: 980, category: 'Shopping', date: '2026-02-18', type: 'debit', merchant: 'Nykaa', paymentMethod: 'card', status: 'success' },
    { id: 't028', name: 'Hotel Booking', amount: 7500, category: 'Travel', date: '2026-02-22', type: 'debit', merchant: 'OYO Rooms', paymentMethod: 'card', status: 'success' },
    { id: 't029', name: 'Doctor Consultation', amount: 600, category: 'Health', date: '2026-02-08', type: 'debit', merchant: 'Apollo Clinic', paymentMethod: 'upi', status: 'success' },
    { id: 't030', name: 'Disney+ Hotstar', amount: 299, category: 'Entertainment', date: '2026-02-05', type: 'debit', merchant: 'Disney+', paymentMethod: 'card', status: 'success' },
    { id: 't031', name: 'Zomato Meals', amount: 780, category: 'Food', date: '2026-02-20', type: 'debit', merchant: 'Zomato', paymentMethod: 'upi', status: 'success' },
    { id: 't032', name: 'Bus Pass', amount: 400, category: 'Travel', date: '2026-02-02', type: 'debit', merchant: 'City Transport', paymentMethod: 'card', status: 'success' },

    // January 2026
    { id: 't033', name: 'Salary Credit', amount: 75000, category: 'Income', date: '2026-01-01', type: 'credit', merchant: 'Employer Corp', paymentMethod: 'transfer', status: 'success' },
    { id: 't034', name: 'New Year Dinner', amount: 3500, category: 'Food', date: '2026-01-01', type: 'debit', merchant: 'Taj Restaurant', paymentMethod: 'card', status: 'success' },
    { id: 't035', name: 'Annual Insurance', amount: 12500, category: 'Bills', date: '2026-01-15', type: 'debit', merchant: 'LIC', paymentMethod: 'transfer', status: 'success' },
    { id: 't036', name: 'Myntra Sale', amount: 3200, category: 'Shopping', date: '2026-01-20', type: 'debit', merchant: 'Myntra', paymentMethod: 'card', status: 'success' },
    { id: 't037', name: 'Flight Tickets', amount: 8400, category: 'Travel', date: '2026-01-08', type: 'debit', merchant: 'Air India', paymentMethod: 'card', status: 'success' },
    { id: 't038', name: 'Gym Membership', amount: 2500, category: 'Health', date: '2026-01-01', type: 'debit', merchant: 'Gold\'s Gym', paymentMethod: 'card', status: 'success' },
    { id: 't039', name: 'Bonus Credit', amount: 20000, category: 'Income', date: '2026-01-25', type: 'credit', merchant: 'Employer Corp', paymentMethod: 'transfer', status: 'success' },
    { id: 't040', name: 'YouTube Premium', amount: 129, category: 'Entertainment', date: '2026-01-10', type: 'debit', merchant: 'Google', paymentMethod: 'card', status: 'success' },

    // December 2025
    { id: 't041', name: 'Salary Credit', amount: 75000, category: 'Income', date: '2025-12-01', type: 'credit', merchant: 'Employer Corp', paymentMethod: 'transfer', status: 'success' },
    { id: 't042', name: 'Christmas Shopping', amount: 6800, category: 'Shopping', date: '2025-12-24', type: 'debit', merchant: 'Amazon', paymentMethod: 'card', status: 'success' },
    { id: 't043', name: 'Holiday Trip', amount: 14500, category: 'Travel', date: '2025-12-22', type: 'debit', merchant: 'MakeMyTrip', paymentMethod: 'card', status: 'success' },
    { id: 't044', name: 'Restaurant Bills', amount: 2800, category: 'Food', date: '2025-12-15', type: 'debit', merchant: 'Various', paymentMethod: 'card', status: 'success' },
    { id: 't045', name: 'Internet Bill', amount: 999, category: 'Bills', date: '2025-12-10', type: 'debit', merchant: 'Jio Fiber', paymentMethod: 'card', status: 'success' },
    { id: 't046', name: 'Medical Lab Test', amount: 1200, category: 'Health', date: '2025-12-05', type: 'debit', merchant: 'Thyrocare', paymentMethod: 'upi', status: 'success' },

    // November 2025
    { id: 't047', name: 'Salary Credit', amount: 75000, category: 'Income', date: '2025-11-01', type: 'credit', merchant: 'Employer Corp', paymentMethod: 'transfer', status: 'success' },
    { id: 't048', name: 'Black Friday Sale', amount: 4500, category: 'Shopping', date: '2025-11-28', type: 'debit', merchant: 'Flipkart', paymentMethod: 'card', status: 'success' },
    { id: 't049', name: 'Food Delivery', amount: 1200, category: 'Food', date: '2025-11-15', type: 'debit', merchant: 'Swiggy', paymentMethod: 'upi', status: 'success' },
    { id: 't050', name: 'Electricity Bill', amount: 1720, category: 'Bills', date: '2025-11-08', type: 'debit', merchant: 'City Power', paymentMethod: 'upi', status: 'success' },
]

// ========================
// MONTHLY STATS RAW DATA
// ========================
export const monthlyExpensesRaw = [
    { month: 'Nov 25', expenses: 22200, income: 75000 },
    { month: 'Dec 25', expenses: 26300, income: 75000 },
    { month: 'Jan 26', expenses: 30229, income: 95000 },
    { month: 'Feb 26', expenses: 16749, income: 75000 },
    { month: 'Mar 26', expenses: 13608, income: 90000 },
    { month: 'Apr 26', expenses: 10364, income: 75000 },
]

// ========================
// SAVINGS TIPS
// ========================
export const savingsTips = [
    'Set a ₹500/week limit for food delivery apps.',
    'Review unused subscriptions monthly — you may save ₹2,000+',
    'Use public transport twice a week to cut travel costs by 30%.',
    'Invest 20% of your income for long-term wealth building.',
    'Shop during sales events to maximise savings on Shopping.',
]
