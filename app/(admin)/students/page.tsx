// import { Button } from "@/components/ui/button"
import { Button } from "@base-ui/react/button"
import { Plus } from "lucide-react"

export default function AdminStudentsPage() {
  const students = [
    {
      id: "st-1",
      name: "Alex Johnson",
      regNumber: "CBT-2026-0812",
      email: "alex.j@example.com",
      center: "Lagos Central CBT Hub",
      status: "ACTIVE",
    },
    {
      id: "st-2",
      name: "Sarah Williams",
      regNumber: "CBT-2026-0813",
      email: "sarah.w@example.com",
      center: "Abuja Tech Institute",
      status: "ACTIVE",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black">Candidate Management</h1>
          <p className="text-xs text-muted-foreground">Register students, generate examination passcodes, and assign testing centers.</p>
        </div>

        <Button className="font-bold gap-1.5 bg-primary text-primary-foreground">
          <Plus className="h-4 w-4" /> Register Student
        </Button>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b bg-muted/40 font-bold text-muted-foreground uppercase tracking-wider">
              <tr>
                <th className="p-4">Candidate Name</th>
                <th className="p-4">Registration Number</th>
                <th className="p-4">Email</th>
                <th className="p-4">Assigned Center</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y font-medium">
              {students.map((st) => (
                <tr key={st.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4 font-bold text-sm text-foreground">{st.name}</td>
                  <td className="p-4 font-mono font-semibold text-primary">{st.regNumber}</td>
                  <td className="p-4 text-muted-foreground">{st.email}</td>
                  <td className="p-4">{st.center}</td>
                  <td className="p-4">
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-600">
                      {st.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <Button className="text-xs">Manage</Button>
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
