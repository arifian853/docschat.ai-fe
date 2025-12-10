import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Activity, MessageSquare, FileText, Zap, TrendingUp, Calendar, Loader2, AlertCircle } from 'lucide-react';
import { getUsageSummary, type UsageSummary } from '@/services/usageService';

export const UsageTab = () => {
    const [usage, setUsage] = useState<UsageSummary | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchUsage();
    }, []);

    const fetchUsage = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getUsageSummary();
            setUsage(data);
        } catch (err) {
            setError('Failed to load usage data');
            console.error('Error fetching usage:', err);
        } finally {
            setLoading(false);
        }
    };

    const formatNumber = (num: number) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-64 gap-4">
                <AlertCircle className="h-10 w-10 text-destructive" />
                <p className="text-destructive">{error}</p>
                <Button onClick={fetchUsage}>Retry</Button>
            </div>
        );
    }

    const stats = [
        {
            title: 'Total Queries',
            value: formatNumber(usage?.totalQueries || 0),
            description: 'Chat messages processed',
            icon: MessageSquare,
            color: 'text-blue-500',
            bgColor: 'bg-blue-500/10',
        },
        {
            title: 'Tokens Used',
            value: formatNumber(usage?.totalTokens || 0),
            description: 'Total tokens consumed',
            icon: Zap,
            color: 'text-yellow-500',
            bgColor: 'bg-yellow-500/10',
        },
        {
            title: 'Documents Processed',
            value: formatNumber(usage?.totalDocuments || 0),
            description: 'Files added to knowledge bases',
            icon: FileText,
            color: 'text-green-500',
            bgColor: 'bg-green-500/10',
        },
    ];

    const recentDays = usage?.dailyUsage?.slice(0, 7) || [];

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-semibold">Usage Statistics</h2>
                    <p className="text-sm text-muted-foreground">
                        Monitor your API usage and resource consumption
                    </p>
                </div>
                <Button variant="outline" className="gap-2" onClick={fetchUsage}>
                    <Activity className="h-4 w-4" />
                    Refresh
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardContent className="p-6">
                            <div className="flex items-center gap-4">
                                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.bgColor}`}>
                                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold">{stat.value}</p>
                                    <p className="text-sm font-medium">{stat.title}</p>
                                    <p className="text-xs text-muted-foreground">{stat.description}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Usage Trend */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Recent Activity
                    </CardTitle>
                    <CardDescription>
                        Your usage over the last 7 days
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {recentDays.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                            <Calendar className="h-10 w-10 text-muted-foreground/50 mb-3" />
                            <p className="text-sm font-medium">No recent activity</p>
                            <p className="text-xs text-muted-foreground mt-1">
                                Start using the chat to see your usage statistics
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {recentDays.map((day) => {
                                const maxQueries = Math.max(...recentDays.map(d => d.queries));
                                const percentage = maxQueries > 0 ? (day.queries / maxQueries) * 100 : 0;

                                return (
                                    <div key={day._id} className="space-y-1">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-muted-foreground">
                                                {new Date(day.date).toLocaleDateString(undefined, {
                                                    weekday: 'short',
                                                    month: 'short',
                                                    day: 'numeric'
                                                })}
                                            </span>
                                            <span className="font-medium">
                                                {day.queries} queries • {formatNumber(day.tokensUsed)} tokens
                                            </span>
                                        </div>
                                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-primary rounded-full transition-all duration-500"
                                                style={{ width: `${percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Info */}
            <Card className="bg-muted/30 border-border/50">
                <CardContent className="p-4">
                    <div className="flex gap-3">
                        <Activity className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                        <div className="space-y-1">
                            <p className="text-sm font-medium">Understanding Your Usage</p>
                            <ul className="text-xs text-muted-foreground space-y-1">
                                <li>• <strong>Queries:</strong> Each chat message counts as one query</li>
                                <li>• <strong>Tokens:</strong> Roughly 4 characters per token (varies by language)</li>
                                <li>• <strong>Documents:</strong> Files processed and added to your knowledge bases</li>
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
