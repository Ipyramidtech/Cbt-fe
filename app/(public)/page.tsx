import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GraduationCap, ShieldCheck, Laptop, Award, ArrowRight } from "lucide-react"

export default function PublicLandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Top Navbar */}
      <header className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="text-lg font-extrabold tracking-tight">CBT Portal</span>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link href="/login">
            <Button size="sm" className="gap-1.5 font-semibold">
              Take Exam <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-5xl mx-auto space-y-8 py-16">
        <div className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-xs font-semibold text-primary">
          <ShieldCheck className="h-4 w-4" /> Secure High-Concurrency Exam Engine
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight max-w-3xl leading-tight">
          Next-Generation Computer Based Testing System
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl">
          Empowering schools, candidates, and centers with resilient, instant-sync, distraction-free online and offline examination environments.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link href="/exam/demo-exam-101">
            <Button size="lg" className="gap-2 font-bold px-8 h-12 bg-primary text-primary-foreground text-base shadow-lg hover:shadow-xl transition-all">
              <Laptop className="h-5 w-5" /> Try Demo Exam Session
            </Button>
          </Link>

          <Link href="/login">
            <Button size="lg" variant="outline" className="font-semibold h-12 px-6">
              Portal Login
            </Button>
          </Link>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16 text-left w-full">
          <div className="rounded-2xl border bg-card p-6 shadow-xs space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 font-bold">
              <Laptop className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold">Offline & Auto-Save</h3>
            <p className="text-sm text-muted-foreground">
              Guaranteed answer persistence. Local queueing syncs automatically even during network disconnections.
            </p>
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-xs space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 font-bold">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold">Isolated Exam Mode</h3>
            <p className="text-sm text-muted-foreground">
              Distraction-free environment with keyboard navigation shortcuts (`A-D`, `Arrows`), timer drift correction, and anti-cheat event handling.
            </p>
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-xs space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-600 font-bold">
              <Award className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold">Instant Analytics</h3>
            <p className="text-sm text-muted-foreground">
              Real-time submission verification, candidate performance tracking, and automated question bank analytics.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-6 text-center text-xs text-muted-foreground">
        © 2026 CBT Platform. All rights reserved.
      </footer>
    </div>
  )
}
