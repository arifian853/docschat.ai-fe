import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Search, Upload, FileIcon, MoreHorizontal, Trash2, Download, Eye } from 'lucide-react';

const dummyFiles = [
    { id: 1, name: 'Q4_Financial_Report.pdf', type: 'pdf', size: '2.4 MB', status: 'uploaded', date: '2024-12-01' },
    { id: 2, name: 'Project_Proposal.docx', type: 'doc', size: '540 KB', status: 'uploaded', date: '2024-11-28' },
    { id: 3, name: 'Meeting_Notes.txt', type: 'txt', size: '12 KB', status: 'uploaded', date: '2024-11-25' },
    { id: 4, name: 'Research_Paper.pdf', type: 'pdf', size: '4.1 MB', status: 'processing', date: '2024-11-20' },
    { id: 5, name: 'Data_Export.csv', type: 'csv', size: '890 KB', status: 'uploaded', date: '2024-11-18' },
];

export const FileManagementTab = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredFiles = dummyFiles.filter(file =>
        file.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-semibold">File Management</h2>
                    <p className="text-sm text-muted-foreground">Upload and manage your source files in Cloudinary</p>
                </div>
                <Button className="gap-2">
                    <Upload className="h-4 w-4" />
                    Upload Files
                </Button>
            </div>

            {/* Search */}
            <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    placeholder="Search files..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                />
            </div>

            {/* Files Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredFiles.map((file) => (
                    <Card key={file.id} className="group cursor-pointer transition-all hover:shadow-md">
                        <CardContent className="p-4">
                            <div className="mb-3 flex items-start justify-between">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                                    <FileIcon className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Badge variant={file.status === 'uploaded' ? 'default' : 'secondary'}>
                                        {file.status}
                                    </Badge>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem><Eye className="h-4 w-4 mr-2" />Preview</DropdownMenuItem>
                                            <DropdownMenuItem><Download className="h-4 w-4 mr-2" />Download</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive"><Trash2 className="h-4 w-4 mr-2" />Delete</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </div>
                            <h3 className="text-sm font-medium truncate mb-1">{file.name}</h3>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <span>{file.size}</span>
                                <span>•</span>
                                <span>{file.date}</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {/* Upload Card */}
                <Card className="cursor-pointer border-dashed transition-all hover:border-primary hover:bg-muted/50">
                    <CardContent className="flex h-full min-h-[140px] flex-col items-center justify-center p-6 text-center">
                        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                            <Upload className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <p className="text-sm font-medium">Upload Files</p>
                        <p className="text-xs text-muted-foreground mt-1">Drag & drop or click</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
