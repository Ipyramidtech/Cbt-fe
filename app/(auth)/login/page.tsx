"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { GraduationCap, UserCheck, School, ArrowRight } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [role, setRole] = useState<"STUDENT" | "SCHOOL_ADMIN">("STUDENT")
  const [regNumber, setRegNumber] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (role === "STUDENT") {
      router.push("/student/dashboard")
    } else {
      router.push("/admin/dashboard")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
      <div className="w-full max-w-md bg-card border rounded-2xl p-8 shadow-xl space-y-6">
        {/* Header Logo */}
        <div className="text-center space-y-2">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-bold shadow-md">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-black tracking-tight">CBT Portal Access</h1>
          <p className="text-xs text-muted-foreground">Select your role to sign into your examination workspace</p>
        </div>

        {/* Role Toggle Tabs */}
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setRole("STUDENT")}
            className={`flex items-center justify-center gap-2 rounded-lg py-2 transition-all ${
              role === "STUDENT"
                ? "bg-background text-foreground shadow-2xs font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <UserCheck className="h-3.5 w-3.5" /> Candidate Login
          </button>

          <button
            type="button"
            onClick={() => setRole("SCHOOL_ADMIN")}
            className={`flex items-center justify-center gap-2 rounded-lg py-2 transition-all ${
              role === "SCHOOL_ADMIN"
                ? "bg-background text-foreground shadow-2xs font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <School className="h-3.5 w-3.5" /> Admin / Center
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {role === "STUDENT" ? (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Registration / Candidate Number</label>
              <input
                type="text"
                required
                placeholder="e.g. CBT-2026-8891"
                value={regNumber}
                onChange={(e) => setRegNumber(e.target.value)}
                className="w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
          ) : (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">School / Admin Email</label>
              <input
                type="email"
                required
                placeholder="admin@school.edu"
                value={regNumber}
                onChange={(e) => setRegNumber(e.target.value)}
                className="w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">Passcode / Access Key</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <Button type="submit" className="w-full h-11 font-bold gap-2 text-sm bg-primary text-primary-foreground shadow-sm">
            <span>Enter Portal</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        {/* Demo Quick Entry */}
        <div className="border-t pt-4 text-center space-y-2">
          <span className="text-xs text-muted-foreground">Quick Testing Direct Links:</span>
          <div className="flex flex-wrap gap-2 justify-center text-xs">
            <Link href="/student/dashboard" className="text-primary hover:underline font-medium">
              Student Portal →
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link href="/admin/dashboard" className="text-primary hover:underline font-medium">
              Admin Portal →
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link href="/exam/demo-exam-101" className="text-emerald-600 dark:text-emerald-400 hover:underline font-bold">
              Direct Exam Mode →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
