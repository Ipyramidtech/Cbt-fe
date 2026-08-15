import Link from "next/link"
import { GraduationCap, LayoutDashboard, FileText, Award, LogOut, User } from "lucide-react"

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-muted/20 text-foreground">
      {/* Top Navbar */}
      <header className="border-b bg-card px-6 py-3 sticky top-0 z-40 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-6">
          <Link href="/student/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
              <GraduationCap className="h-4 w-4" />
            </div>
            <span className="font-extrabold text-base tracking-tight">Student Portal</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-xs font-semibold text-muted-foreground">
            <Link
              href="/student/dashboard"
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 hover:bg-muted hover:text-foreground transition-all"
            >
              <LayoutDashboard className="h-3.5 w-3.5" /> Dashboard
            </Link>
            <Link
              href="/student/exams"
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 hover:bg-muted hover:text-foreground transition-all"
            >
              <FileText className="h-3.5 w-3.5" /> Available Exams
            </Link>
            <Link
              href="/student/results"
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 hover:bg-muted hover:text-foreground transition-all"
            >
              <Award className="h-3.5 w-3.5" /> My Results
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground border-r pr-3 hidden sm:flex">
            <User className="h-3.5 w-3.5 text-primary" />
            <span>Alex Johnson (CBT-2026-0812)</span>
          </div>

          <Link href="/login">
            <button className="flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-destructive transition-colors">
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </Link>
        </div>
      </header>

      {/* Main View Container */}
      <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto">{children}</main>
    </div>
  )
}
