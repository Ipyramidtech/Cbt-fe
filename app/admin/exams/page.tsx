import { Button } from "@/components/ui/button"
import { Plus, Play } from "lucide-react"
import Link from "next/link"

export default function AdminExamsPage() {
  const exams = [
    {
      id: "demo-exam-101",
      title: "National General CBT Assessment 2026",
      code: "EXAM-2026-A1",
      duration: "30 Mins",
      questionsCount: 10,
      candidatesCount: 1248,
      status: "PUBLISHED",
    },
    {
      id: "math-102",
      title: "Mathematics Speed Test - Algebra & Calculus",
      code: "EXAM-2026-M2",
      duration: "45 Mins",
      questionsCount: 25,
      candidatesCount: 650,
      status: "DRAFT",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black">Examination Management</h1>
          <p className="text-xs text-muted-foreground">Configure, schedule, and publish CBT examinations.</p>
        </div>

        <Button className="font-bold gap-1.5 bg-primary text-primary-foreground">
          <Plus className="h-4 w-4" /> Create Exam
        </Button>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b bg-muted/40 font-bold text-muted-foreground uppercase tracking-wider">
              <tr>
                <th className="p-4">Exam Title</th>
                <th className="p-4">Code</th>
                <th className="p-4">Duration</th>
                <th className="p-4">Questions</th>
                <th className="p-4">Candidates</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y font-medium">
              {exams.map((exam) => (
                <tr key={exam.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4 font-bold text-sm text-foreground">{exam.title}</td>
                  <td className="p-4 font-mono text-muted-foreground">{exam.code}</td>
                  <td className="p-4">{exam.duration}</td>
                  <td className="p-4">{exam.questionsCount}</td>
                  <td className="p-4 font-mono font-bold">{exam.candidatesCount}</td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        exam.status === "PUBLISHED"
                          ? "bg-emerald-500/10 text-emerald-600"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {exam.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <Link href={`/exam/${exam.id}`}>
                      <Button size="sm" variant="outline" className="gap-1 text-xs">
                        <Play className="h-3 w-3" /> Test Mode
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
