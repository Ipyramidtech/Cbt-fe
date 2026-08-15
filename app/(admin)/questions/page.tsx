// import { Button } from "@/components/ui/button"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function AdminQuestionsPage() {
  const questions = [
    {
      id: "q-1",
      subject: "Mathematics",
      content: "Solve for x: 3x + 15 = 45",
      type: "MCQ (4 Options)",
      points: 2,
    },
    {
      id: "q-2",
      subject: "Physics",
      content: "What is the SI unit of electrical resistance?",
      type: "MCQ (4 Options)",
      points: 2,
    },
    {
      id: "q-3",
      subject: "General Knowledge",
      content: "Which planet is known as the Red Planet?",
      type: "MCQ (4 Options)",
      points: 1,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black">Question Bank Repository</h1>
          <p className="text-xs text-muted-foreground">Manage question categories, MCQ choices, diagrams, and point scoring.</p>
        </div>

        <Button className="font-bold gap-1.5 bg-primary text-primary-foreground">
          <Plus className="h-4 w-4" /> Add Question
        </Button>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b bg-muted/40 font-bold text-muted-foreground uppercase tracking-wider">
              <tr>
                <th className="p-4">Subject</th>
                <th className="p-4">Question Content</th>
                <th className="p-4">Format</th>
                <th className="p-4">Points</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y font-medium">
              {questions.map((q) => (
                <tr key={q.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                      {q.subject}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-sm text-foreground max-w-md truncate">{q.content}</td>
                  <td className="p-4 text-muted-foreground">{q.type}</td>
                  <td className="p-4 font-mono font-bold">{q.points} pt</td>
                  <td className="p-4 text-right">
                    <Button size="sm" variant="ghost" className="text-xs">Edit</Button>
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
