"use client"

import { useState, use } from "react"
import Link from "next/link"
import { useExamSession } from "@/features/exam-session/hooks/use-exam-session"
import { useExamTimer } from "@/features/exam-session/hooks/use-exam-timer"
import { ExamHeader } from "@/features/exam-session/components/exam-header"
import { QuestionCard } from "@/features/exam-session/components/question-card"
import { QuestionNavigation } from "@/features/exam-session/components/question-navigation"
import { SubmitExamDialog } from "@/features/exam-session/components/submit-exam-dialog"
import { ExamQuestion } from "@/features/exam-session/types"
import { Button } from "@/components/ui/button"
import { Award, Home } from "lucide-react"

// Rich CBT Mock Questions
const MOCK_QUESTIONS: ExamQuestion[] = [
  {
    id: "q-101",
    questionNumber: 1,
    subject: "Mathematics",
    points: 1,
    content: "If 3x + 15 = 45, what is the value of 2x - 5?",
    options: [
      { id: "opt-1", key: "A", text: "15" },
      { id: "opt-2", key: "B", text: "20" },
      { id: "opt-3", key: "C", text: "25" },
      { id: "opt-4", key: "D", text: "30" },
    ],
  },
  {
    id: "q-102",
    questionNumber: 2,
    subject: "Physics",
    points: 1,
    content: "Which of the following physical quantities is a vector quantity?",
    options: [
      { id: "opt-5", key: "A", text: "Electric Potential" },
      { id: "opt-6", key: "B", text: "Momentum" },
      { id: "opt-7", key: "C", text: "Specific Heat Capacity" },
      { id: "opt-8", key: "D", text: "Work done" },
    ],
  },
  {
    id: "q-103",
    questionNumber: 3,
    subject: "Chemistry",
    points: 1,
    content: "What is the oxidation state of Manganese in Potassium Permanganate (KMnO₄)?",
    options: [
      { id: "opt-9", key: "A", text: "+2" },
      { id: "opt-10", key: "B", text: "+5" },
      { id: "opt-11", key: "C", text: "+7" },
      { id: "opt-12", key: "D", text: "+6" },
    ],
  },
  {
    id: "q-104",
    questionNumber: 4,
    subject: "English Language",
    points: 1,
    content: "Choose the option nearest in meaning to the underlined word: The professor's lecture was completely *lucid*.",
    options: [
      { id: "opt-13", key: "A", text: "Ambiguous" },
      { id: "opt-14", key: "B", text: "Clear and easily understood" },
      { id: "opt-15", key: "C", text: "Boring and lengthy" },
      { id: "opt-16", key: "D", text: "Complicated" },
    ],
  },
  {
    id: "q-105",
    questionNumber: 5,
    subject: "General Knowledge",
    points: 1,
    content: "Which African country is known as the Giant of Africa?",
    options: [
      { id: "opt-17", key: "A", text: "Ghana" },
      { id: "opt-18", key: "B", text: "South Africa" },
      { id: "opt-19", key: "C", text: "Nigeria" },
      { id: "opt-20", key: "D", text: "Kenya" },
    ],
  },
  {
    id: "q-106",
    questionNumber: 6,
    subject: "Computer Studies",
    points: 1,
    content: "Which data structure operates on a First-In, First-Out (FIFO) protocol?",
    options: [
      { id: "opt-21", key: "A", text: "Stack" },
      { id: "opt-22", key: "B", text: "Queue" },
      { id: "opt-23", key: "C", text: "Binary Tree" },
      { id: "opt-24", key: "D", text: "Graph" },
    ],
  },
  {
    id: "q-107",
    questionNumber: 7,
    subject: "Mathematics",
    points: 1,
    content: "Find the derivative of f(x) = 4x³ - 5x² + 7x - 9 with respect to x.",
    options: [
      { id: "opt-25", key: "A", text: "12x² - 10x + 7" },
      { id: "opt-26", key: "B", text: "12x² - 5x + 7" },
      { id: "opt-27", key: "C", text: "4x² - 10x + 7" },
      { id: "opt-28", key: "D", text: "12x³ - 10x² + 7" },
    ],
  },
  {
    id: "q-108",
    questionNumber: 8,
    subject: "Physics",
    points: 1,
    content: "What is the speed of light in a vacuum approximately equal to?",
    options: [
      { id: "opt-29", key: "A", text: "3 × 10⁸ m/s" },
      { id: "opt-30", key: "B", text: "3 × 10⁶ m/s" },
      { id: "opt-31", key: "C", text: "1.5 × 10⁸ m/s" },
      { id: "opt-32", key: "D", text: "3 × 10¹⁰ m/s" },
    ],
  },
  {
    id: "q-109",
    questionNumber: 9,
    subject: "Biology",
    points: 1,
    content: "Which organelle is known as the powerhouse of the cell?",
    options: [
      { id: "opt-33", key: "A", text: "Ribosome" },
      { id: "opt-34", key: "B", text: "Nucleus" },
      { id: "opt-35", key: "C", text: "Mitochondrion" },
      { id: "opt-36", key: "D", text: "Golgi apparatus" },
    ],
  },
  {
    id: "q-110",
    questionNumber: 10,
    subject: "General Knowledge",
    points: 1,
    content: "What is the capital city of France?",
    options: [
      { id: "opt-37", key: "A", text: "Berlin" },
      { id: "opt-38", key: "B", text: "Madrid" },
      { id: "opt-39", key: "C", text: "Rome" },
      { id: "opt-40", key: "D", text: "Paris" },
    ],
  },
]

export default function ExamPage({ params }: { params: Promise<{ examId: string }> }) {
  const resolvedParams = use(params)
  const [isSubmitDialogOpen, setIsSubmitDialogOpen] = useState(false)
  const [startTime] = useState(() => Date.now())

  // Initialize Exam Session Engine
  const {
    session,
    currentQuestion,
    answeredCount,
    totalQuestions,
    unansweredCount,
    flaggedCount,
    selectAnswer,
    toggleFlag,
    goToQuestion,
    nextQuestion,
    previousQuestion,
    submitExam,
  } = useExamSession({
    examId: resolvedParams.examId,
    examTitle: "National General CBT Assessment 2026",
    subject: "General Science & Mathematics",
    candidateName: "Alex Johnson",
    registrationNumber: "CBT-2026-0812",
    totalDurationSeconds: 1800, // 30 minutes
    startTime,
    questions: MOCK_QUESTIONS,
  })

  // Timer Integration
  const { formattedTime, isWarning, isCritical } = useExamTimer({
    totalDurationSeconds: session.totalDurationSeconds,
    startTime: session.startTime,
    onTimeExpired: submitExam,
    isSubmitted: session.isSubmitted,
  })

  // Correct options mapping for scoring (Mock answer key: opt-1=A, opt-6=B, opt-11=C, opt-14=B, opt-19=C, opt-22=B, opt-25=A, opt-29=A, opt-35=C, opt-40=D)
  const correctKey: Record<string, string> = {
    "q-101": "opt-1",
    "q-102": "opt-6",
    "q-103": "opt-11",
    "q-104": "opt-14",
    "q-105": "opt-19",
    "q-106": "opt-22",
    "q-107": "opt-25",
    "q-108": "opt-29",
    "q-109": "opt-35",
    "q-110": "opt-40",
  }

  // Calculate score upon submission
  let correctCount = 0
  if (session.isSubmitted) {
    Object.entries(session.answers).forEach(([qId, optId]) => {
      if (correctKey[qId] === optId) {
        correctCount += 1
      }
    })
  }

  // Submitted Final Results Screen
  if (session.isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
        <div className="w-full max-w-lg bg-card border rounded-2xl p-8 shadow-2xl space-y-6 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 font-bold shadow-xs mx-auto">
            <Award className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-black text-foreground">Examination Submitted!</h1>
            <p className="text-xs text-muted-foreground">
              Your CBT responses have been securely recorded and synced to the central database server.
            </p>
          </div>

          <div className="rounded-2xl border bg-muted/30 p-6 space-y-3">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
              Candidate Score
            </div>
            <div className="text-4xl font-black font-mono text-emerald-600 dark:text-emerald-400">
              {correctCount} / {totalQuestions}
            </div>
            <div className="text-xs font-bold text-muted-foreground">
              Score: {((correctCount / totalQuestions) * 100).toFixed(0)}%
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <Link href="/student/dashboard">
              <Button size="lg" className="font-bold gap-2 bg-primary text-primary-foreground">
                <Home className="h-4 w-4" /> Return to Student Portal
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/20 text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Header */}
      <ExamHeader
        examTitle={session.examTitle}
        subject={session.subject}
        candidateName={session.candidateName}
        registrationNumber={session.registrationNumber}
        formattedTime={formattedTime}
        isWarning={isWarning}
        isCritical={isCritical}
        syncStatus={session.syncStatus}
        onSubmitClick={() => setIsSubmitDialogOpen(true)}
        isSubmitted={session.isSubmitted}
      />

      {/* Main Examination Viewport */}
      <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Left 3 columns: Current Question Card */}
        <div className="lg:col-span-3 w-full flex flex-col h-full">
          {currentQuestion && (
            <QuestionCard
              question={currentQuestion}
              totalQuestions={totalQuestions}
              selectedOptionId={session.answers[currentQuestion.id]}
              isFlagged={session.flaggedQuestionIds.includes(currentQuestion.id)}
              onSelectOption={(optId) => selectAnswer(currentQuestion.id, optId)}
              onToggleFlag={() => toggleFlag(currentQuestion.id)}
              onNext={nextQuestion}
              onPrevious={previousQuestion}
              hasPrevious={session.currentQuestionIndex > 0}
              hasNext={session.currentQuestionIndex < totalQuestions - 1}
              isSubmitted={session.isSubmitted}
            />
          )}
        </div>

        {/* Right 1 column: Question Navigation Grid */}
        <div className="lg:col-span-1 w-full sticky top-20">
          <QuestionNavigation
            questions={session.questions}
            currentIndex={session.currentQuestionIndex}
            answers={session.answers}
            flaggedIds={session.flaggedQuestionIds}
            onSelectQuestion={goToQuestion}
          />
        </div>
      </main>

      {/* Pre-Submission Modal */}
      <SubmitExamDialog
        isOpen={isSubmitDialogOpen}
        onClose={() => setIsSubmitDialogOpen(false)}
        onConfirmSubmit={() => {
          setIsSubmitDialogOpen(false)
          submitExam()
        }}
        answeredCount={answeredCount}
        unansweredCount={unansweredCount}
        flaggedCount={flaggedCount}
      />
    </div>
  )
}
