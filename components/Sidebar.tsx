'use client'

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Landmark,
  ArrowLeftRight,
  Send,
  Sparkles,
  Zap,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Footer from './Footer'
import PlaidLink from './PlaidLink'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', route: '/' },
  { icon: Landmark, label: 'My Banks', route: '/my-banks' },
  { icon: ArrowLeftRight, label: 'Transactions', route: '/transaction-history' },
  { icon: Send, label: 'Transfer', route: '/payment-transfer' },
  { icon: Sparkles, label: 'AI Insights', route: '/ai-insights' },
]

const sidebarVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
}

const linkVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  },
}

const Sidebar = ({ user }: SiderbarProps) => {
  const pathname = usePathname()

  return (
    <section className="sidebar glass-sidebar">
      <nav className="flex flex-col gap-2">
        {/* Logo */}
        <Link href="/" className="mb-8 cursor-pointer flex items-center gap-2.5 px-1">
          <div className="flex size-8 items-center justify-center rounded-lg shrink-0"
            style={{ background: 'linear-gradient(135deg,#7C3AED,#2563EB)' }}>
            <Zap className="size-4 text-white" />
          </div>
          <h1 className="sidebar-logo">Zensync</h1>
        </Link>

        {/* Nav links */}
        <motion.div
          className="flex flex-col gap-1"
          variants={sidebarVariants}
          initial="hidden"
          animate="visible"
        >
          {navItems.map((item) => {
            const isActive =
              pathname === item.route || pathname.startsWith(`${item.route}/`)
            const Icon = item.icon
            return (
              <motion.div key={item.label} variants={linkVariants}>
                <Link
                  href={item.route}
                  className={cn('sidebar-link', { 'active-nav': isActive })}
                >
                  <Icon
                    className={cn('size-5 shrink-0', {
                      'text-white': isActive,
                      'text-white/50': !isActive,
                    })}
                  />
                  <span className={cn('sidebar-label', { 'text-white': isActive })}>
                    {item.label}
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>

        <div className="mt-4">
          <PlaidLink user={user} />
        </div>
      </nav>

      <Footer user={user} />
    </section>
  )
}

export default Sidebar