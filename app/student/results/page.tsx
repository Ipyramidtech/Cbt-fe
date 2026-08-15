// Results page

export default function StudentResultsPage() {
  const results = [
    {
      id: "res-1",
      title: "JAMB Practice Mock Exam #2",
      date: "Aug 10, 2026",
      score: 312,
      totalScore: 400,
      percentage: 78,
      status: "PASSED",
    },
    {
      id: "res-2",
      title: "WAEC Computer Studies Mock",
      date: "Jul 28, 2026",
      score: 91,
      totalScore: 100,
      percentage: 91,
      status: "EXCELLENT",
    },
    {
      id: "res-3",
      title: "Physics Mechanics Diagnostic Test",
      date: "Jul 15, 2026",
      score: 64,
      totalScore: 100,
      percentage: 64,
      status: "PASSED",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black">My Examination Results</h1>
        <p className="text-xs text-muted-foreground">Historical performance and scores for completed CBT examinations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {results.map((r) => (
          <div key={r.id} className="rounded-xl border bg-card p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">{r.date}</span>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-bold text-emerald-600">
                {r.status}
              </span>
            </div>

            <div>
              <h2 className="text-base font-bold text-foreground">{r.title}</h2>
            </div>

            <div className="border-t pt-3 flex items-baseline justify-between">
              <span className="text-xs text-muted-foreground">Final Score</span>
              <div className="text-right">
                <span className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
                  {r.score}
                </span>
                <span className="text-xs text-muted-foreground font-mono"> / {r.totalScore}</span>
                <div className="text-xs font-semibold text-muted-foreground">{r.percentage}% Score</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
