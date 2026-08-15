"use client"

import { ExamQuestion } from "../types"
import { Flag, CheckCircle2, Circle } from "lucide-react"

interface QuestionNavigationProps {
  questions: ExamQuestion[]
  currentIndex: number
  answers: Record<string, string>
  flaggedIds: string[]
  onSelectQuestion: (index: number) => void
}

export function QuestionNavigation({
  questions,
  currentIndex,
  answers,
  flaggedIds,
  onSelectQuestion,
}: QuestionNavigationProps) {
  const answeredCount = Object.keys(answers).length
  const flaggedCount = flaggedIds.length
  const totalCount = questions.length
  const unansweredCount = totalCount - answeredCount

  return (
    <div className="flex flex-col bg-card rounded-xl border p-4 shadow-xs space-y-4 w-full">
      {/* Overview Stats */}
      <div className="space-y-2">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Question Palette
        </h2>

        <div className="grid grid-cols-2 gap-2 text-xs font-medium">
          <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-2.5 py-1.5 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>{answeredCount} Answered</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-amber-500/10 px-2.5 py-1.5 text-amber-600 dark:text-amber-400">
            <Flag className="h-3.5 w-3.5" />
            <span>{flaggedCount} Flagged</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-muted px-2.5 py-1.5 text-muted-foreground col-span-2">
            <Circle className="h-3.5 w-3.5" />
            <span>{unansweredCount} Unanswered Remaining</span>
          </div>
        </div>
      </div>

      <div className="border-t" />

      {/* Grid of Question Buttons */}
      <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-5 lg:grid-cols-5 gap-2 max-h-72 overflow-y-auto pr-1">
        {questions.map((q, idx) => {
          const isCurrent = idx === currentIndex
          const isAnswered = Boolean(answers[q.id])
          const isFlagged = flaggedIds.includes(q.id)

          let btnClass = "bg-muted text-muted-foreground hover:bg-muted/80 border-transparent"

          if (isAnswered && isFlagged) {
            btnClass = "bg-amber-500 text-white font-bold ring-2 ring-emerald-500"
          } else if (isAnswered) {
            btnClass = "bg-emerald-600 text-white font-bold"
          } else if (isFlagged) {
            btnClass = "bg-amber-500 text-white font-bold"
          }

          if (isCurrent) {
            btnClass += " ring-3 ring-primary ring-offset-2 ring-offset-background"
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onSelectQuestion(idx)}
              className={`relative flex h-10 w-full items-center justify-center rounded-lg font-mono text-xs font-semibold transition-all duration-150 shadow-2xs ${btnClass}`}
            >
              {q.questionNumber}
              {isFlagged && (
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-500 text-[9px] text-white">
                  ★
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
