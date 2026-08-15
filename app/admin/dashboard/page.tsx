import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus, School, FileText, CheckCircle2, Activity } from "lucide-react"

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black">CBT System Overview</h1>
          <p className="text-xs text-muted-foreground">Monitoring active examination sessions, CBT centers, and live candidates.</p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/admin/exams">
            <Button size="sm" className="font-bold gap-1.5 bg-primary text-primary-foreground">
              <Plus className="h-4 w-4" /> Create New Exam
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border bg-card p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Active Exam Sessions</span>
            <Activity className="h-4 w-4 text-emerald-500 animate-pulse" />
          </div>
          <div className="text-3xl font-black font-mono">1,248</div>
          <div className="text-[11px] text-emerald-600 font-semibold">Live Candidates Concurrent</div>
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Registered CBT Centers</span>
            <School className="h-4 w-4 text-primary" />
          </div>
          <div className="text-3xl font-black font-mono">42</div>
          <div className="text-[11px] text-muted-foreground font-semibold">100% Online & Synced</div>
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Question Bank Items</span>
            <FileText className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-3xl font-black font-mono">15,400</div>
          <div className="text-[11px] text-muted-foreground font-semibold">Across 12 Subjects</div>
        </div>

        <div className="rounded-xl border bg-card p-5 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Total Submissions Today</span>
            <CheckCircle2 className="h-4 w-4 text-purple-500" />
          </div>
          <div className="text-3xl font-black font-mono">3,890</div>
          <div className="text-[11px] text-purple-600 font-semibold">Zero Sync Failures</div>
        </div>
      </div>

      {/* Live Active Exams */}
      <div className="space-y-3">
        <h2 className="text-base font-bold text-foreground">Live Examinations in Progress</h2>

        <div className="rounded-xl border bg-card overflow-hidden divide-y">
          <div className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="font-bold text-sm">National General CBT Assessment 2026</span>
              </div>
              <div className="text-muted-foreground">Centers: 28 Active • Subject: General Science & Math</div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="font-mono font-bold text-sm">842 Students</div>
                <div className="text-[11px] text-emerald-600 font-semibold">Writing Now</div>
              </div>
              <Link href="/exam/demo-exam-101">
                <Button size="sm" variant="outline" className="text-xs font-semibold">Preview Exam</Button>
              </Link>
            </div>
          </div>

          <div className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="font-bold text-sm">JAMB Computer Science Speed Mock</span>
              </div>
              <div className="text-muted-foreground">Centers: 14 Active • Subject: Computer Studies</div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="font-mono font-bold text-sm">406 Students</div>
                <div className="text-[11px] text-emerald-600 font-semibold">Writing Now</div>
              </div>
              <Link href="/exam/demo-exam-101">
                <Button size="sm" variant="outline" className="text-xs font-semibold">Preview Exam</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
