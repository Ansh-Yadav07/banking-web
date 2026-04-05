'use client'

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Landmark,
  ArrowLeftRight,
  Send,
  Sparkles,
  Menu,
  Zap,
} from 'lucide-react'
import Link from "next/link"
import { usePathname } from "next/navigation"
import Footer from "./Footer"

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', route: '/' },
  { icon: Landmark, label: 'My Banks', route: '/my-banks' },
  { icon: ArrowLeftRight, label: 'Transactions', route: '/transaction-history' },
  { icon: Send, label: 'Transfer', route: '/payment-transfer' },
  { icon: Sparkles, label: 'AI Insights', route: '/ai-insights' },
]

const MobileNav = ({ user }: MobileNavProps) => {
  const pathname = usePathname()

  return (
    <section className="w-full max-w-[264px]">
      <Sheet>
        <SheetTrigger>
          <Menu className="size-7 text-white/80 cursor-pointer hover:text-white transition-colors" />
        </SheetTrigger>

        <SheetContent
          side="left"
          className="border-r border-white/10 !bg-[#080618] backdrop-blur-2xl"
        >
          {/* Logo */}
          <Link href="/" className="cursor-pointer flex items-center gap-2.5 px-2 mb-8">
            <div
              className="flex size-8 items-center justify-center rounded-lg shrink-0"
              style={{ background: 'linear-gradient(135deg,#7C3AED,#2563EB)' }}
            >
              <Zap className="size-4 text-white" />
            </div>
            <h1 className="text-xl font-bold font-ibm-plex-serif"
              style={{
                background: 'linear-gradient(135deg, #a78bfa, #818cf8, #60a5fa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
              Zensync
            </h1>
          </Link>

          <div className="mobilenav-sheet">
            <nav className="flex h-full flex-col gap-1">
              {navItems.map((item) => {
                const isActive =
                  pathname === item.route || pathname.startsWith(`${item.route}/`)
                const Icon = item.icon

                return (
                  <SheetClose asChild key={item.route}>
                    <Link
                      href={item.route}
                      className={cn(
                        'mobilenav-sheet_close',
                        isActive
                          ? 'bg-gradient-to-r from-violet-600/30 to-indigo-600/20 border border-violet-500/40 text-white'
                          : 'text-white/60 hover:text-white'
                      )}
                    >
                      <Icon className={cn('size-5 shrink-0', isActive ? 'text-violet-300' : 'text-white/50')} />
                      <p className="text-sm font-semibold">{item.label}</p>
                    </Link>
                  </SheetClose>
                )
              })}
            </nav>

            <Footer user={user} type="mobile" />
          </div>
        </SheetContent>
      </Sheet>
    </section>
  )
}

export default MobileNav