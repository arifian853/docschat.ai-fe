import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { File, MoreHorizontal, Trash2, Download, Eye, AlertCircle, Loader2, FileText, Image, HardDrive, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { getFiles, deleteFile, type FileRecord } from '@/services/fileService';

export const FileManagementTab = () => {
    const [files, setFiles] = useState<FileRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [deletingId, setDeletingId] = useState<string | null>(null);

    useEffect(() => {
        fetchFiles();
    }, []);

    const fetchFiles = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getFiles();
            setFiles(data);
        } catch (err) {
            setError('Failed to load files');
            console.error('Error fetching files:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteFile = async (id: string) => {
        try {
            setDeletingId(id);
            await deleteFile(id);
            setFiles(files.filter(f => f._id !== id));
        } catch (err) {
            console.error('Error deleting file:', err);
        } finally {
            setDeletingId(null);
        }
    };

    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const getFileIcon = (mimeType: string) => {
        if (mimeType.startsWith('image/')) return Image;
        if (mimeType === 'application/pdf') return FileText;
        return File;
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'processed': return 'bg-green-500';
            case 'processing': return 'bg-yellow-500';
            case 'failed': return 'bg-red-500';
            default: return 'bg-gray-500';
        }
    };

    const filteredFiles = files.filter(file =>
        file.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
        file.originalName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalSize = files.reduce((acc, file) => acc + file.size, 0);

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
                <Button onClick={fetchFiles}>Retry</Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-semibold">File Management</h2>
                    <p className="text-sm text-muted-foreground">
                        View and manage all your uploaded files
                    </p>
                </div>
                <Button variant="outline" className="gap-2" onClick={fetchFiles}>
                    <HardDrive className="h-4 w-4" />
                    Refresh
                </Button>
            </div>

            {/* Stats */}
            <div className="grid gap-3 sm:grid-cols-3">
                <Card className="border-border/50">
                    <CardContent className="flex items-center gap-3 p-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <File className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{files.length}</p>
                            <p className="text-xs text-muted-foreground">Total Files</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-border/50">
                    <CardContent className="flex items-center gap-3 p-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                            <HardDrive className="h-5 w-5 text-blue-500" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{formatFileSize(totalSize)}</p>
                            <p className="text-xs text-muted-foreground">Total Size</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-border/50">
                    <CardContent className="flex items-center gap-3 p-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                            <FileText className="h-5 w-5 text-green-500" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">
                                {files.filter(f => f.status === 'processed').length}
                            </p>
                            <p className="text-xs text-muted-foreground">Processed</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Search */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search files..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                />
            </div>

            {/* Files List */}
            <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">
                    {searchQuery ? `${filteredFiles.length} results` : 'Your Files'}
                </h3>

                {files.length === 0 ? (
                    <Card className="border-dashed">
                        <CardContent className="flex flex-col items-center justify-center py-8 text-center">
                            <File className="h-10 w-10 text-muted-foreground/50 mb-3" />
                            <p className="text-sm font-medium">No files uploaded yet</p>
                            <p className="text-xs text-muted-foreground mt-1">
                                Upload documents to your knowledge bases to see them here
                            </p>
                        </CardContent>
                    </Card>
                ) : filteredFiles.length === 0 ? (
                    <Card className="border-dashed">
                        <CardContent className="flex flex-col items-center justify-center py-8 text-center">
                            <Search className="h-10 w-10 text-muted-foreground/50 mb-3" />
                            <p className="text-sm font-medium">No files found</p>
                            <p className="text-xs text-muted-foreground mt-1">
                                Try a different search term
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-3">
                        {filteredFiles.map((file, index) => {
                            const FileIcon = getFileIcon(file.mimeType);
                            return (
                                <motion.div
                                    key={file._id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.03 }}
                                >
                                    <Card className={deletingId === file._id ? 'opacity-50' : ''}>
                                        <CardContent className="flex items-center justify-between p-4">
                                            <div className="flex items-center gap-4 flex-1 min-w-0">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                                                    <FileIcon className="h-5 w-5 text-muted-foreground" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2">
                                                        <h3 className="font-medium truncate">{file.originalName}</h3>
                                                        <Badge
                                                            variant="outline"
                                                            className="text-xs shrink-0"
                                                        >
                                                            <div className={`h-1.5 w-1.5 rounded-full ${getStatusColor(file.status)} mr-1.5`} />
                                                            {file.status}
                                                        </Badge>
                                                    </div>
                                                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                                                        <span>{formatFileSize(file.size)}</span>
                                                        <span>•</span>
                                                        <span>{new Date(file.createdAt).toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" disabled={deletingId === file._id}>
                                                            {deletingId === file._id ? (
                                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                            ) : (
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            )}
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        {file.cloudinaryUrl && (
                                                            <>
                                                                <DropdownMenuItem
                                                                    onClick={() => window.open(file.cloudinaryUrl, '_blank')}
                                                                >
                                                                    <Eye className="h-4 w-4 mr-2" />
                                                                    View
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem
                                                                    onClick={() => window.open(file.cloudinaryUrl, '_blank')}
                                                                >
                                                                    <Download className="h-4 w-4 mr-2" />
                                                                    Download
                                                                </DropdownMenuItem>
                                                            </>
                                                        )}
                                                        <DropdownMenuItem
                                                            className="text-destructive"
                                                            onClick={() => handleDeleteFile(file._id)}
                                                        >
                                                            <Trash2 className="h-4 w-4 mr-2" />
                                                            Delete
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Info */}
            <Card className="bg-muted/30 border-border/50">
                <CardContent className="p-4">
                    <div className="flex gap-3">
                        <HardDrive className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                        <div className="space-y-1">
                            <p className="text-sm font-medium">File Storage</p>
                            <p className="text-xs text-muted-foreground">
                                Files are stored securely in the cloud (Cloudinary) after being processed and vectorized.
                                Deleting a file will also remove its chunks from the knowledge base.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
