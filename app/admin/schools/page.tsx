import { Button } from "@/components/ui/button"
import { Plus, Wifi } from "lucide-react"

export default function AdminSchoolsPage() {
  const centers = [
    {
      id: "sc-1",
      name: "Lagos Central CBT Hub",
      code: "CENTER-001",
      capacity: 250,
      activeSessions: 180,
      status: "ONLINE",
    },
    {
      id: "sc-2",
      name: "Abuja Tech Institute",
      code: "CENTER-002",
      capacity: 300,
      activeSessions: 220,
      status: "ONLINE",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black">CBT Centers & Schools</h1>
          <p className="text-xs text-muted-foreground">Manage physical examination centers, capacity limits, and live network health.</p>
        </div>

        <Button className="font-bold gap-1.5 bg-primary text-primary-foreground">
          <Plus className="h-4 w-4" /> Add CBT Center
        </Button>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b bg-muted/40 font-bold text-muted-foreground uppercase tracking-wider">
              <tr>
                <th className="p-4">Center Name</th>
                <th className="p-4">Center Code</th>
                <th className="p-4">Machine Capacity</th>
                <th className="p-4">Active writing</th>
                <th className="p-4">Sync Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y font-medium">
              {centers.map((c) => (
                <tr key={c.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4 font-bold text-sm text-foreground">{c.name}</td>
                  <td className="p-4 font-mono text-muted-foreground">{c.code}</td>
                  <td className="p-4 font-mono">{c.capacity} Laptops</td>
                  <td className="p-4 font-mono font-bold text-emerald-600">{c.activeSessions} Candidates</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-600">
                      <Wifi className="h-3 w-3" /> {c.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <Button size="sm" variant="ghost" className="text-xs">Inspect</Button>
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
