import Link from "next/link"
// import { Button } from "@/components/ui/button"
import { Play, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function StudentExamsPage() {
  const exams = [
    {
      id: "demo-exam-101",
      title: "National General CBT Assessment 2026",
      subject: "General Mathematics & Science",
      duration: "30 Mins",
      questionsCount: 10,
      status: "ACTIVE",
    },
    {
      id: "math-102",
      title: "Mathematics Speed Test - Algebra & Calculus",
      subject: "Mathematics",
      duration: "45 Mins",
      questionsCount: 25,
      status: "UPCOMING",
    },
    {
      id: "eng-103",
      title: "English Comprehension & Grammar Test",
      subject: "English Language",
      duration: "40 Mins",
      questionsCount: 30,
      status: "SCHEDULED",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black">Available Examinations</h1>
        <p className="text-xs text-muted-foreground">Select an active examination below to begin your CBT session.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {exams.map((exam) => (
          <div key={exam.id} className="rounded-xl border bg-card p-5 shadow-2xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                  {exam.subject}
                </span>
                {exam.status === "ACTIVE" && (
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-bold text-emerald-600">
                    Live Now
                  </span>
                )}
              </div>
              <h2 className="text-lg font-bold text-foreground">{exam.title}</h2>
              <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1">
                <span className="flex items-center gap-1 font-medium">
                  <Clock className="h-3.5 w-3.5" /> {exam.duration}
                </span>
                <span>•</span>
                <span>{exam.questionsCount} Questions</span>
              </div>
            </div>

            <Link href={`/exam/${exam.id}`}>
              <Button size="sm" className="font-bold gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white">
                <Play className="h-3.5 w-3.5 fill-current" /> Start Exam
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
