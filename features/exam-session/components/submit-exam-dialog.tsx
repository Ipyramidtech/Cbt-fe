"use client"

import { Button } from "@/components/ui/button"
import { AlertTriangle, CheckCircle2, Flag, HelpCircle, Send, X } from "lucide-react"

interface SubmitExamDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirmSubmit: () => void
  answeredCount: number
  unansweredCount: number
  flaggedCount: number
}

export function SubmitExamDialog({
  isOpen,
  onClose,
  onConfirmSubmit,
  answeredCount,
  unansweredCount,
  flaggedCount,
}: SubmitExamDialogProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-card border rounded-2xl p-6 shadow-2xl space-y-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground rounded-lg p-1"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Dialog Header */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Send className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">Submit Exam</h2>
            <p className="text-xs text-muted-foreground">Are you sure you want to finish your test?</p>
          </div>
        </div>

        {/* Unanswered Warning Banner if any */}
        {unansweredCount > 0 && (
          <div className="flex items-start gap-3 rounded-xl bg-amber-500/10 border border-amber-500/20 p-3.5 text-amber-800 dark:text-amber-300 text-xs">
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Attention: </span>
              You still have <strong>{unansweredCount}</strong> unanswered question(s). Unanswered questions will receive 0 points.
            </div>
          </div>
        )}

        {/* Summary Card */}
        <div className="grid grid-cols-3 gap-3 rounded-xl border bg-muted/30 p-4 text-center">
          <div>
            <div className="flex justify-center text-emerald-500 mb-1">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <div className="text-lg font-bold font-mono">{answeredCount}</div>
            <div className="text-[11px] text-muted-foreground font-medium">Answered</div>
          </div>

          <div>
            <div className="flex justify-center text-amber-500 mb-1">
              <HelpCircle className="h-4 w-4" />
            </div>
            <div className="text-lg font-bold font-mono">{unansweredCount}</div>
            <div className="text-[11px] text-muted-foreground font-medium">Unanswered</div>
          </div>

          <div>
            <div className="flex justify-center text-amber-600 mb-1">
              <Flag className="h-4 w-4" />
            </div>
            <div className="text-lg font-bold font-mono">{flaggedCount}</div>
            <div className="text-[11px] text-muted-foreground font-medium">Flagged</div>
          </div>
        </div>

        {/* Dialog Actions */}
        <div className="flex items-center gap-3 pt-2">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Continue Test
          </Button>

          <Button
            onClick={onConfirmSubmit}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-2"
          >
            <Send className="h-4 w-4" />
            Submit Now
          </Button>
        </div>
      </div>
    </div>
  )
}
