import { Button } from "@/components/ui/button"
import { Download, CheckCircle2 } from "lucide-react"

export default function AdminResultsPage() {
  const results = [
    {
      id: "res-101",
      candidateName: "Alex Johnson",
      regNumber: "CBT-2026-0812",
      examTitle: "National General CBT Assessment 2026",
      score: "8 / 10",
      percentage: "80%",
      status: "VERIFIED",
    },
    {
      id: "res-102",
      candidateName: "Sarah Williams",
      regNumber: "CBT-2026-0813",
      examTitle: "National General CBT Assessment 2026",
      score: "9 / 10",
      percentage: "90%",
      status: "VERIFIED",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black">Examination Results & Analytics</h1>
          <p className="text-xs text-muted-foreground">View submitted candidate test scores, verify anti-cheat integrity, and export CSV reports.</p>
        </div>

        <Button className="font-bold gap-1.5 bg-primary text-primary-foreground">
          <Download className="h-4 w-4" /> Export CSV
        </Button>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b bg-muted/40 font-bold text-muted-foreground uppercase tracking-wider">
              <tr>
                <th className="p-4">Candidate Name</th>
                <th className="p-4">Registration No.</th>
                <th className="p-4">Exam Name</th>
                <th className="p-4">Raw Score</th>
                <th className="p-4">Percentage</th>
                <th className="p-4">Integrity Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y font-medium">
              {results.map((r) => (
                <tr key={r.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4 font-bold text-sm text-foreground">{r.candidateName}</td>
                  <td className="p-4 font-mono font-semibold text-primary">{r.regNumber}</td>
                  <td className="p-4">{r.examTitle}</td>
                  <td className="p-4 font-mono font-bold">{r.score}</td>
                  <td className="p-4 font-mono font-bold text-emerald-600">{r.percentage}</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-600">
                      <CheckCircle2 className="h-3 w-3" /> {r.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <Button size="sm" variant="ghost" className="text-xs">View Breakdown</Button>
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
