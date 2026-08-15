"use client"

import { useEffect } from "react"
import { ExamQuestion } from "../types"
import { Button } from "@/components/ui/button"
import { Flag, ChevronLeft, ChevronRight, Check } from "lucide-react"

interface QuestionCardProps {
  question: ExamQuestion
  totalQuestions: number
  selectedOptionId?: string
  isFlagged: boolean
  onSelectOption: (optionId: string) => void
  onToggleFlag: () => void
  onNext: () => void
  onPrevious: () => void
  hasPrevious: boolean
  hasNext: boolean
  isSubmitted: boolean
}

export function QuestionCard({
  question,
  totalQuestions,
  selectedOptionId,
  isFlagged,
  onSelectOption,
  onToggleFlag,
  onNext,
  onPrevious,
  hasPrevious,
  hasNext,
  isSubmitted,
}: QuestionCardProps) {
  // Keyboard shortcut listeners (A, B, C, D, Arrow keys)
  useEffect(() => {
    if (isSubmitted) return

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user typing in input fields
      if (["INPUT", "TEXTAREA", "SELECT"].includes((e.target as HTMLElement).tagName)) return

      const key = e.key.toUpperCase()

      if (["A", "B", "C", "D", "E"].includes(key)) {
        const optionMatch = question.options.find((opt) => opt.key === key)
        if (optionMatch) {
          onSelectOption(optionMatch.id)
        }
      } else if (e.key === "ArrowRight" && hasNext) {
        onNext()
      } else if (e.key === "ArrowLeft" && hasPrevious) {
        onPrevious()
      } else if (key === "F") {
        onToggleFlag()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [question, onSelectOption, onNext, onPrevious, onToggleFlag, hasNext, hasPrevious, isSubmitted])

  return (
    <div className="flex flex-col flex-1 bg-card rounded-xl border shadow-xs overflow-hidden max-w-4xl mx-auto w-full">
      {/* Question Header Bar */}
      <div className="flex items-center justify-between border-b px-6 py-4 bg-muted/30">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground">
            {question.questionNumber}
          </span>
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Question {question.questionNumber} of {totalQuestions}
          </span>
        </div>

        <Button
          variant={isFlagged ? "default" : "outline"}
          size="sm"
          onClick={onToggleFlag}
          disabled={isSubmitted}
          className={`gap-1.5 transition-all text-xs font-semibold ${
            isFlagged
              ? "bg-amber-500 hover:bg-amber-600 text-white border-amber-500"
              : "text-muted-foreground hover:text-amber-600 hover:border-amber-400"
          }`}
        >
          <Flag className={`h-3.5 w-3.5 ${isFlagged ? "fill-current" : ""}`} />
          <span>{isFlagged ? "Flagged for Review" : "Flag Question"}</span>
          <kbd className="hidden sm:inline-block rounded bg-muted/60 px-1 font-mono text-[10px]">F</kbd>
        </Button>
      </div>

      {/* Question Content Body */}
      <div className="p-6 space-y-6 flex-1 overflow-y-auto">
        <div className="text-base sm:text-lg font-medium leading-relaxed text-foreground">
          {question.content}
        </div>

        {question.imageUrl && (
          <div className="my-4 overflow-hidden rounded-lg border bg-muted/20 p-2">
            {/* eslint-disable-next-html-element-suppression */}
            <img src={question.imageUrl} alt={`Question ${question.questionNumber}`} className="max-h-64 object-contain mx-auto rounded" />
          </div>
        )}

        {/* Options List */}
        <div className="space-y-3 pt-2">
          {question.options.map((option) => {
            const isSelected = selectedOptionId === option.id

            return (
              <button
                key={option.id}
                type="button"
                disabled={isSubmitted}
                onClick={() => onSelectOption(option.id)}
                className={`w-full flex items-center gap-4 rounded-xl border p-4 text-left transition-all duration-150 ${
                  isSelected
                    ? "border-primary bg-primary/10 text-foreground ring-2 ring-primary/20 shadow-2xs"
                    : "border-border bg-background hover:bg-muted/50 text-foreground"
                }`}
              >
                {/* Option Badge (A, B, C, D) */}
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold transition-colors ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground group-hover:bg-muted/80"
                  }`}
                >
                  {isSelected ? <Check className="h-4 w-4 stroke-[3]" /> : option.key}
                </span>

                {/* Option Text */}
                <span className="flex-1 text-sm sm:text-base font-normal">{option.text}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between border-t p-4 bg-muted/10 gap-3">
        <Button
          variant="outline"
          onClick={onPrevious}
          disabled={!hasPrevious}
          className="gap-2 font-medium"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Previous</span>
        </Button>

        <div className="text-xs text-muted-foreground hidden md:block">
          Use <kbd className="rounded bg-muted px-1 py-0.5 font-mono">A-D</kbd> keys to pick, <kbd className="rounded bg-muted px-1 py-0.5 font-mono">←</kbd> <kbd className="rounded bg-muted px-1 py-0.5 font-mono">→</kbd> to navigate
        </div>

        <Button
          variant="default"
          onClick={onNext}
          disabled={!hasNext}
          className="gap-2 font-medium"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
