import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import CasesByStatusChart from "@/components/dashboard/cases-by-status-chart";
import RecoveryRateChart from "@/components/dashboard/recovery-rate-chart";
import CaseClusterChart from "@/components/dashboard/case-cluster-chart";
import { DollarSign, TrendingUp, Archive, Users } from "lucide-react";
import { mockCases, mockAgents } from "@/lib/mock-data";

export default function AnalyticsPage() {
  const totalDebt = mockCases.reduce((sum, item) => sum + item.amount, 0);
  const recoveredDebt = mockCases.filter(c => c.status === 'paid').reduce((sum, item) => sum + item.amount, 0);
  const recoveryRate = totalDebt > 0 ? (recoveredDebt / totalDebt) * 100 : 0;
  const openCases = mockCases.filter(c => !['paid', 'escalated'].includes(c.status)).length;

  return (
    <div className="grid gap-4 md:gap-8">
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Debt Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalDebt.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            <p className="text-xs text-muted-foreground">Across all outstanding cases</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Recovery Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recoveryRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">+5.2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Open Cases</CardTitle>
            <Archive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{openCases}</div>
            <p className="text-xs text-muted-foreground">{mockCases.filter(c => c.status === 'new').length} new cases today</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Active Agents</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockAgents.length}</div>
            <p className="text-xs text-muted-foreground">Across all DCAs</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recovery Rate Over Time</CardTitle>
            <CardDescription>Monthly recovery rate trends.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <RecoveryRateChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Case Distribution by Cluster</CardTitle>
            <CardDescription>Breakdown of cases by debtor behavioral cluster.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <CaseClusterChart />
          </CardContent>
        </Card>
        <Card className="col-span-full">
            <CardHeader>
                <CardTitle>Cases Overview</CardTitle>
                <CardDescription>A breakdown of all cases by their current status.</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
                <CasesByStatusChart />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
