"use client"

import { SyncStatus } from "../types"
import { Button } from "@/components/ui/button"
import { Clock, Wifi, WifiOff, RefreshCw, User, BookOpen, Send } from "lucide-react"

interface ExamHeaderProps {
  examTitle: string
  subject: string
  candidateName: string
  registrationNumber: string
  formattedTime: string
  isWarning: boolean
  isCritical: boolean
  syncStatus: SyncStatus
  onSubmitClick: () => void
  isSubmitted: boolean
}

export function ExamHeader({
  examTitle,
  subject,
  candidateName,
  registrationNumber,
  formattedTime,
  isWarning,
  isCritical,
  syncStatus,
  onSubmitClick,
  isSubmitted,
}: ExamHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex flex-col border-b bg-background/95 backdrop-blur-md transition-colors md:flex-row md:items-center md:justify-between px-4 py-3 gap-3 shadow-xs">
      {/* Exam & Candidate Metadata */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base font-bold tracking-tight text-foreground">{examTitle}</h1>
            <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
              <BookOpen className="h-3 w-3" />
              {subject}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
            <span className="flex items-center gap-1 font-medium">
              <User className="h-3 w-3" /> {candidateName}
            </span>
            <span>•</span>
            <span className="font-mono">REG: {registrationNumber}</span>
          </div>
        </div>
      </div>

      {/* Right Tools: Sync Status, Timer, Submit */}
      <div className="flex items-center justify-between md:justify-end gap-3 border-t md:border-t-0 pt-2 md:pt-0">
        {/* Connection / Sync Pill */}
        <div className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium bg-muted/60 text-muted-foreground">
          {syncStatus === "synced" && (
            <>
              <Wifi className="h-3.5 w-3.5 text-emerald-500" />
              <span className="hidden sm:inline">Connected</span>
            </>
          )}
          {syncStatus === "syncing" && (
            <>
              <RefreshCw className="h-3.5 w-3.5 animate-spin text-blue-500" />
              <span>Saving...</span>
            </>
          )}
          {syncStatus === "offline_queued" && (
            <>
              <WifiOff className="h-3.5 w-3.5 text-amber-500" />
              <span>Offline Queue</span>
            </>
          )}
        </div>

        {/* Timer Display */}
        <div
          className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-mono font-bold transition-all shadow-2xs ${
            isCritical
              ? "bg-red-500 text-white animate-pulse"
              : isWarning
              ? "bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/40"
              : "bg-muted text-foreground border"
          }`}
        >
          <Clock className="h-4 w-4" />
          <span>{formattedTime}</span>
        </div>

        {/* Submit Action */}
        {!isSubmitted && (
          <Button onClick={onSubmitClick} variant="default" size="sm" className="gap-1.5 font-semibold bg-emerald-600 hover:bg-emerald-700 text-white">
            <Send className="h-3.5 w-3.5" />
            <span>Finish Exam</span>
          </Button>
        )}
      </div>
    </header>
  )
}
