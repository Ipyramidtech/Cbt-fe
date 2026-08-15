import Link from "next/link"
import { ShieldCheck, LayoutDashboard, FileText, HelpCircle, Users, School, Award, LogOut } from "lucide-react"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-muted/20 text-foreground">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-card hidden md:flex flex-col justify-between p-4 sticky top-0 h-screen shadow-2xs">
        <div className="space-y-6">
          {/* Admin Header */}
          <Link href="/admin/dashboard" className="flex items-center gap-2.5 px-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold shadow-sm">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight block leading-tight">CBT Admin</span>
              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">Management</span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="space-y-1 text-xs font-semibold">
            <Link
              href="/admin/dashboard"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
            >
              <LayoutDashboard className="h-4 w-4" /> Overview Dashboard
            </Link>
            <Link
              href="/admin/exams"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
            >
              <FileText className="h-4 w-4" /> Exams Manager
            </Link>
            <Link
              href="/admin/questions"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
            >
              <HelpCircle className="h-4 w-4" /> Question Bank
            </Link>
            <Link
              href="/admin/students"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
            >
              <Users className="h-4 w-4" /> Students / Candidates
            </Link>
            <Link
              href="/admin/schools"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
            >
              <School className="h-4 w-4" /> Schools & Centers
            </Link>
            <Link
              href="/admin/results"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
            >
              <Award className="h-4 w-4" /> Results & Processing
            </Link>
          </nav>
        </div>

        {/* Footer Admin User profile */}
        <div className="border-t pt-3 flex items-center justify-between">
          <div className="text-xs">
            <div className="font-bold">System Administrator</div>
            <div className="text-muted-foreground text-[11px]">admin@cbtportal.com</div>
          </div>

          <Link href="/login">
            <button className="text-muted-foreground hover:text-destructive p-1 rounded-lg">
              <LogOut className="h-4 w-4" />
            </button>
          </Link>
        </div>
      </aside>

      {/* Main Content View */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="border-b bg-card px-4 py-3 md:hidden flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <span className="font-bold text-sm">CBT Admin Portal</span>
          </div>
          <Link href="/login" className="text-xs text-muted-foreground font-semibold">Logout</Link>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6">{children}</main>
      </div>
    </div>
  )
}
