'use client'

import { useRouter } from 'next/navigation'
import { logoutAccount } from '@/lib/actions/user.actions'
import { LogOut } from 'lucide-react'

const Footer = ({ user, type = 'desktop' }: FooterProps) => {
  const router = useRouter()

  const handleLogOut = async () => {
    const loggedOut = await logoutAccount()
    if (loggedOut) router.push('/sign-in')
  }

  const isMobile = type === 'mobile'

  return (
    <footer className="footer">
      {/* Avatar */}
      <div className={isMobile ? 'footer_name-mobile' : 'footer_name'}>
        <p className="text-sm font-bold text-white">
          {user?.firstName?.[0]?.toUpperCase()}
        </p>
      </div>

      {/* Name / email */}
      <div className={isMobile ? 'footer_email-mobile' : 'footer_email'}>
        <h1 className="text-xs truncate text-white font-semibold">
          {user?.firstName}
        </h1>
        <p className="text-[11px] truncate" style={{ color: 'rgba(255,255,255,0.45)' }}>
          {user?.email}
        </p>
      </div>

      {/* Logout */}
      <div
        className="footer_image flex items-center justify-center cursor-pointer"
        onClick={handleLogOut}
        title="Log out"
      >
        <LogOut className="size-4 text-red-400 hover:text-red-300 transition-colors" />
      </div>
    </footer>
  )
}

export default Footer