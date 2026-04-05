import MobileNav from "@/components/MobileNav";
import Sidebar from "@/components/Sidebar";
import { getLoggedInUser } from "@/lib/actions/user.actions";
import { Zap } from "lucide-react";
import { redirect } from "next/navigation";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const loggedIn = await getLoggedInUser();

  if (!loggedIn) redirect('/sign-in')

  return (
    <main className="flex h-screen w-full font-inter overflow-hidden">
      <Sidebar user={loggedIn} />

      <div className="flex size-full flex-col overflow-hidden">
        {/* Mobile header */}
        <div className="root-layout">
          <div className="flex items-center gap-2">
            <div
              className="flex size-7 items-center justify-center rounded-lg"
              style={{ background: 'linear-gradient(135deg,#7C3AED,#2563EB)' }}
            >
              <Zap className="size-3.5 text-white" />
            </div>
            <span
              className="text-base font-bold font-ibm-plex-serif"
              style={{
                background: 'linear-gradient(135deg, #a78bfa, #818cf8, #60a5fa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Zensync
            </span>
          </div>
          <MobileNav user={loggedIn} />
        </div>

        {/* Page content */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </div>
    </main>
  );
}
