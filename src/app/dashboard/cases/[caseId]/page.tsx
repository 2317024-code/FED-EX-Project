import Link from "next/link"
import {
  ChevronLeft,
  File,
  ListFilter,
  MoreVertical,
  PlusCircle,
  Upload,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { mockCases, mockDebtors, mockAgents, mockAuditLogs } from "@/lib/mock-data"
import { notFound } from "next/navigation"
import AiSuggestionCard from "@/components/dashboard/ai-suggestion-card"

export default function CaseDetailPage({ params }: { params: { caseId: string } }) {
  const caseData = mockCases.find(c => c.case_id === params.caseId);
  if (!caseData) {
    notFound();
  }
  const debtor = mockDebtors.find(d => d.debtor_id === caseData.debtor_id);
  const agent = mockAgents.find(a => a.agent_id === caseData.assigned_agent_id);
  const auditTrail = mockAuditLogs.filter(log => log.case_id === caseData.case_id);

  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <div className="grid auto-rows-max items-start gap-4 lg:grid-cols-3 lg:gap-8">
        <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
          <Card>
            <CardHeader className="flex flex-row items-start bg-muted/50">
              <div className="grid gap-0.5">
                <CardTitle className="group flex items-center gap-2 text-lg">
                  Case {caseData.case_id}
                </CardTitle>
                <CardDescription>Debtor: {debtor?.name} ({debtor?.debtor_id})</CardDescription>
              </div>
              <div className="ml-auto flex items-center gap-1">
                <Button size="sm" variant="outline" className="h-8 gap-1">
                  <Upload className="h-3.5 w-3.5" />
                  <span className="lg:sr-only xl:not-sr-only xl:whitespace-nowrap">
                    Upload Doc
                  </span>
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="icon" variant="outline" className="h-8 w-8">
                      <MoreVertical className="h-3.5 w-3.5" />
                      <span className="sr-only">More</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Edit Case</DropdownMenuItem>
                    <DropdownMenuItem>Change Status</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      Escalate Case
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="p-6 text-sm">
              <div className="grid gap-3">
                <div className="font-semibold">Case Details</div>
                <ul className="grid gap-3">
                  <li className="flex items-center justify-between">
                    <span className="text-muted-foreground">Amount Due</span>
                    <span>${caseData.amount.toFixed(2)}</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-muted-foreground">Days Overdue</span>
                    <span>{caseData.days_overdue}</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-muted-foreground">Priority Score</span>
                    <span>{caseData.priority_score}/100</span>
                  </li>
                </ul>
                <Separator className="my-2" />
                <ul className="grid gap-3">
                  <li className="flex items-center justify-between">
                    <span className="text-muted-foreground">Status</span>
                    <Badge variant={caseData.status === 'paid' ? 'default' : caseData.status === 'escalated' ? 'destructive' : 'outline'} className="capitalize">{caseData.status}</Badge>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-muted-foreground">Assigned Agent</span>
                    <span>{agent?.name ?? 'Unassigned'}</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Case Audit Trail</CardTitle>
              <CardDescription>Immutable log of all actions taken on this case.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditTrail.map(log => (
                    <TableRow key={log.log_id}>
                      <TableCell>{new Date(log.timestamp).toLocaleString()}</TableCell>
                      <TableCell>{log.user_name}</TableCell>
                      <TableCell>{log.action_type.replace(/_/g, ' ')}</TableCell>
                      <TableCell>{log.details}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
        <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
            {debtor && (
              <Card>
                <CardHeader>
                  <CardTitle>Debtor Information</CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                  <div className="grid gap-3">
                    <div className="font-semibold">{debtor.name}</div>
                    <dl className="grid gap-1">
                      <dt className="text-muted-foreground">Risk Score</dt>
                      <dd>{debtor.risk_score} / 100</dd>
                    </dl>
                    <dl className="grid gap-1">
                      <dt className="text-muted-foreground">Behavioral Cluster</dt>
                      <dd><Badge variant="secondary" className="capitalize">{debtor.cluster_type}</Badge></dd>
                    </dl>
                     <dl className="grid gap-1">
                      <dt className="text-muted-foreground">Last Contact</dt>
                      <dd>{new Date(debtor.last_contact).toLocaleDateString()}</dd>
                    </dl>
                  </div>
                </CardContent>
              </Card>
            )}
            <AiSuggestionCard caseData={caseData} debtor={debtor} />
        </div>
      </div>
    </div>
  )
}
