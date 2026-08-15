import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Play, Clock } from "lucide-react"

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-primary to-primary/80 p-6 text-primary-foreground shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-black">Welcome back, Alex!</h1>
          <p className="text-xs sm:text-sm opacity-90">
            You have <strong>1 scheduled examination</strong> active today. Ensure your internet connection is stable before starting.
          </p>
        </div>

        <Link href="/exam/demo-exam-101">
          <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold gap-2 shadow-sm shrink-0">
            <Play className="h-4 w-4 fill-current" /> Start CBT Exam
          </Button>
        </Link>
      </div>

      {/* Quick Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border bg-card p-4 shadow-2xs space-y-1">
          <span className="text-xs font-medium text-muted-foreground">Active Scheduled Tests</span>
          <div className="text-2xl font-black font-mono">1</div>
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-2xs space-y-1">
          <span className="text-xs font-medium text-muted-foreground">Completed Exams</span>
          <div className="text-2xl font-black font-mono">3</div>
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-2xs space-y-1">
          <span className="text-xs font-medium text-muted-foreground">Average Score</span>
          <div className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">84.5%</div>
        </div>
      </div>

      {/* Active Exam Card */}
      <div className="space-y-3">
        <h2 className="text-base font-bold text-foreground">Today&apos;s Active Examination</h2>

        <div className="rounded-xl border bg-card p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
              <h3 className="text-lg font-bold text-foreground">National General CBT Assessment 2026</h3>
            </div>
            <p className="text-xs text-muted-foreground">
              Subjects: Mathematics, Physics, English Language & General Knowledge
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground pt-1">
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-primary" /> Duration: 30 Minutes
              </span>
              <span>•</span>
              <span>Total Questions: 10</span>
              <span>•</span>
              <span className="text-emerald-600 font-semibold">Status: Ready to Launch</span>
            </div>
          </div>

          <Link href="/exam/demo-exam-101">
            <Button className="w-full md:w-auto font-bold gap-2 bg-emerald-600 hover:bg-emerald-700 text-white">
              <Play className="h-4 w-4 fill-current" /> Enter Examination Hall
            </Button>
          </Link>
        </div>
      </div>

      {/* Past Completed Tests */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-foreground">Recent Examination Results</h2>
          <Link href="/student/results" className="text-xs font-semibold text-primary hover:underline">
            View All →
          </Link>
        </div>

        <div className="rounded-xl border bg-card overflow-hidden divide-y">
          <div className="p-4 flex items-center justify-between text-xs">
            <div className="space-y-0.5">
              <div className="font-bold text-sm">JAMB Practice Mock Exam #2</div>
              <div className="text-muted-foreground">Completed on Aug 10, 2026</div>
            </div>
            <div className="text-right">
              <div className="font-mono font-bold text-base text-emerald-600 dark:text-emerald-400">312 / 400</div>
              <div className="text-[11px] text-emerald-600 font-medium">Passed (78%)</div>
            </div>
          </div>

          <div className="p-4 flex items-center justify-between text-xs">
            <div className="space-y-0.5">
              <div className="font-bold text-sm">WAEC Computer Studies Mock</div>
              <div className="text-muted-foreground">Completed on Jul 28, 2026</div>
            </div>
            <div className="text-right">
              <div className="font-mono font-bold text-base text-emerald-600 dark:text-emerald-400">91 / 100</div>
              <div className="text-[11px] text-emerald-600 font-medium">Excellent (91%)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
