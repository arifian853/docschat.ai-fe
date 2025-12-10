import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Search, Upload, FileIcon, MoreHorizontal, Trash2, Download, Eye, Database } from 'lucide-react';

const dummyKnowledgeBase = [
    { id: 1, name: 'Q4 Financial Report 2024', type: 'pdf', size: '2.4 MB', chunks: 156, status: 'indexed', date: '2024-12-01' },
    { id: 2, name: 'Project Proposal v2', type: 'docx', size: '540 KB', chunks: 42, status: 'indexed', date: '2024-11-28' },
    { id: 3, name: 'Meeting Notes December', type: 'txt', size: '12 KB', chunks: 8, status: 'indexed', date: '2024-11-25' },
    { id: 4, name: 'Research Paper AI ML', type: 'pdf', size: '4.1 MB', chunks: 234, status: 'processing', date: '2024-11-20' },
];

export const KnowledgeBaseTab = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredDocs = dummyKnowledgeBase.filter(doc =>
        doc.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-semibold">Knowledge Base</h2>
                    <p className="text-sm text-muted-foreground">Manage your indexed documents and vector embeddings</p>
                </div>
                <Button className="gap-2">
                    <Upload className="h-4 w-4" />
                    Upload & Index
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Total Documents</CardDescription>
                        <CardTitle className="text-2xl">4</CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Total Chunks</CardDescription>
                        <CardTitle className="text-2xl">440</CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Storage Used</CardDescription>
                        <CardTitle className="text-2xl">7.1 MB</CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Processing</CardDescription>
                        <CardTitle className="text-2xl">1</CardTitle>
                    </CardHeader>
                </Card>
            </div>

            {/* Search and Filter */}
            <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    placeholder="Search knowledge base..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                />
            </div>

            {/* Documents Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredDocs.map((doc, index) => (
                    <motion.div
                        key={doc.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.3 }}
                    >
                        <Card className="group h-full">
                            <CardContent className="p-4">
                                <div className="mb-3 flex items-start justify-between">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                                        <FileIcon className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Badge variant={doc.status === 'indexed' ? 'default' : 'secondary'}>
                                            {doc.status}
                                        </Badge>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem><Eye className="h-4 w-4 mr-2" />View Chunks</DropdownMenuItem>
                                                <DropdownMenuItem><Download className="h-4 w-4 mr-2" />Download</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive"><Trash2 className="h-4 w-4 mr-2" />Delete</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </div>
                                <h3 className="text-sm font-medium truncate mb-1">{doc.name}</h3>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                    <span>{doc.size}</span>
                                    <span>•</span>
                                    <span className="flex items-center gap-1"><Database className="h-3 w-3" />{doc.chunks} chunks</span>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}

                {/* Upload Card */}
                <Card className="cursor-pointer border-dashed transition-all hover:border-primary hover:bg-muted/50">
                    <CardContent className="flex h-full min-h-[140px] flex-col items-center justify-center p-6 text-center">
                        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                            <Upload className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <p className="text-sm font-medium">Upload New Documents</p>
                        <p className="text-xs text-muted-foreground mt-1">PDF, DOCX, TXT supported</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
