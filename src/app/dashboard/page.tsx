import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { mockCases, mockAgents, mockAuditLogs } from "@/lib/mock-data"
import { Landmark, Users, Archive, TrendingUp, DollarSign } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import CasesByStatusChart from "@/components/dashboard/cases-by-status-chart"

export default function DashboardPage() {
  const totalDebt = mockCases.reduce((sum, item) => sum + item.amount, 0)
  const recoveredDebt = mockCases.filter(c => c.status === 'paid').reduce((sum, item) => sum + item.amount, 0)
  const recoveryRate = totalDebt > 0 ? (recoveredDebt / totalDebt) * 100 : 0;
  const openCases = mockCases.filter(c => !['paid', 'escalated'].includes(c.status)).length

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Debt</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${totalDebt.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          <p className="text-xs text-muted-foreground">Across all outstanding cases</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Recovery Rate</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{recoveryRate.toFixed(1)}%</div>
          <p className="text-xs text-muted-foreground">+5.2% from last month</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Open Cases</CardTitle>
          <Archive className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{openCases}</div>
          <p className="text-xs text-muted-foreground">{mockCases.filter(c => c.status === 'new').length} new cases today</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Agents</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{mockAgents.length}</div>
          <p className="text-xs text-muted-foreground">Across all DCAs</p>
        </CardContent>
      </Card>
      <Card className="col-span-1 lg:col-span-2">
        <CardHeader>
          <CardTitle>Cases Overview</CardTitle>
          <CardDescription>A breakdown of all cases by their current status.</CardDescription>
        </CardHeader>
        <CardContent className="pl-2">
          <CasesByStatusChart />
        </CardContent>
      </Card>
      <Card className="col-span-1 lg:col-span-2">
        <CardHeader>
          <CardTitle>Agent Leaderboard</CardTitle>
          <CardDescription>Top performing agents by success rate.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Agent</TableHead>
                <TableHead className="text-right">Success Rate</TableHead>
                <TableHead className="text-right">Case Load</TableHead>
                <TableHead className="text-right">Avg. Recovery (days)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAgents.sort((a,b) => b.success_rate - a.success_rate).slice(0, 4).map(agent => (
                <TableRow key={agent.agent_id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={agent.avatarUrl} alt={agent.name} />
                        <AvatarFallback>{agent.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="font-medium">{agent.name}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">{agent.success_rate.toFixed(1)}%</TableCell>
                  <TableCell className="text-right">{agent.current_case_load}</TableCell>
                  <TableCell className="text-right">{agent.avg_recovery_time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
        <Card className="col-span-full">
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>An immutable log of all system and user actions.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableBody>
                        {mockAuditLogs.map((log) => (
                            <TableRow key={log.log_id}>
                                <TableCell>
                                    <div className="font-medium">{log.action_type.replace(/_/g, ' ')}</div>
                                    <div className="text-sm text-muted-foreground">{log.details}</div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline">{log.case_id}</Badge>
                                </TableCell>
                                <TableCell className="hidden md:table-cell">{log.user_name}</TableCell>
                                <TableCell className="text-right">{new Date(log.timestamp).toLocaleDateString()}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  )
}
