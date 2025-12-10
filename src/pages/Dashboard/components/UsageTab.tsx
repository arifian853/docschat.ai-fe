import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { BarChart3, MessageSquare, FileText, Zap, TrendingUp } from 'lucide-react';

const usageData = [
    { date: '2024-12-08', queries: 45, tokens: 12500, documents: 2 },
    { date: '2024-12-07', queries: 32, tokens: 8900, documents: 1 },
    { date: '2024-12-06', queries: 58, tokens: 15200, documents: 3 },
    { date: '2024-12-05', queries: 21, tokens: 5600, documents: 0 },
    { date: '2024-12-04', queries: 67, tokens: 18400, documents: 4 },
];

export const UsageTab = () => {
    const totalQueries = usageData.reduce((acc, d) => acc + d.queries, 0);
    const totalTokens = usageData.reduce((acc, d) => acc + d.tokens, 0);
    const totalDocuments = usageData.reduce((acc, d) => acc + d.documents, 0);

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-semibold">Usage Statistics</h2>
                <p className="text-sm text-muted-foreground">Monitor your API usage and resource consumption</p>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardDescription>Total Queries</CardDescription>
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalQueries}</div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-green-500" />
                            +12% from last week
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardDescription>Tokens Used</CardDescription>
                        <Zap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{(totalTokens / 1000).toFixed(1)}K</div>
                        <p className="text-xs text-muted-foreground">of 100K monthly limit</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardDescription>Documents Processed</CardDescription>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalDocuments}</div>
                        <p className="text-xs text-muted-foreground">This month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardDescription>Plan</CardDescription>
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Free</div>
                        <Badge variant="secondary" className="mt-1">Upgrade</Badge>
                    </CardContent>
                </Card>
            </div>

            {/* Usage Table */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Daily Usage</CardTitle>
                    <CardDescription>Your usage breakdown by day</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Queries</TableHead>
                                <TableHead className="text-right">Tokens</TableHead>
                                <TableHead className="text-right">Documents</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {usageData.map((row) => (
                                <TableRow key={row.date}>
                                    <TableCell className="font-medium">{row.date}</TableCell>
                                    <TableCell className="text-right">{row.queries}</TableCell>
                                    <TableCell className="text-right">{row.tokens.toLocaleString()}</TableCell>
                                    <TableCell className="text-right">{row.documents}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};
