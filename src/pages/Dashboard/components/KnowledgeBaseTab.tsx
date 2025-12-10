import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Database, Plus, MoreHorizontal, Trash2, Edit2, Upload, X, Loader2, AlertCircle, FileText, Layers } from 'lucide-react';
import { getKnowledgeBases, createKnowledgeBase, updateKnowledgeBase, deleteKnowledgeBase, type KnowledgeBase } from '@/services/knowledgeBaseService';
import { uploadDocument } from '@/services/chatService';

export const KnowledgeBaseTab = () => {
    const [knowledgeBases, setKnowledgeBases] = useState<KnowledgeBase[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingKB, setEditingKB] = useState<KnowledgeBase | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Form state
    const [kbName, setKbName] = useState('');
    const [kbDescription, setKbDescription] = useState('');
    const [formError, setFormError] = useState('');

    // Upload state
    const [uploadingTo, setUploadingTo] = useState<string | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [uploadError, setUploadError] = useState<string | null>(null);

    useEffect(() => {
        fetchKnowledgeBases();
    }, []);

    const fetchKnowledgeBases = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getKnowledgeBases();
            setKnowledgeBases(data);
        } catch (err) {
            setError('Failed to load knowledge bases');
            console.error('Error fetching knowledge bases:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddKB = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormError('');

        if (!kbName.trim()) {
            setFormError('Please enter a name');
            return;
        }

        try {
            setSubmitting(true);
            const newKB = await createKnowledgeBase({
                name: kbName,
                description: kbDescription,
            });
            setKnowledgeBases([newKB, ...knowledgeBases]);
            resetForm();
        } catch (err) {
            setFormError('Failed to create knowledge base');
            console.error('Error creating knowledge base:', err);
        } finally {
            setSubmitting(false);
        }
    };

    const handleUpdateKB = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingKB) return;
        setFormError('');

        if (!kbName.trim()) {
            setFormError('Please enter a name');
            return;
        }

        try {
            setSubmitting(true);
            const updated = await updateKnowledgeBase(editingKB._id, {
                name: kbName,
                description: kbDescription,
            });
            setKnowledgeBases(knowledgeBases.map(kb => kb._id === updated._id ? updated : kb));
            resetForm();
        } catch (err) {
            setFormError('Failed to update knowledge base');
            console.error('Error updating knowledge base:', err);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteKB = async (id: string) => {
        try {
            await deleteKnowledgeBase(id);
            setKnowledgeBases(knowledgeBases.filter(kb => kb._id !== id));
        } catch (err) {
            console.error('Error deleting knowledge base:', err);
        }
    };

    const handleFileUpload = async (kbId: string, e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const allowedTypes = ['application/pdf', 'text/plain', 'image/png', 'image/jpeg', 'image/jpg'];
        if (!allowedTypes.includes(file.type)) {
            setUploadError('File type not supported. Please use PDF, TXT, PNG, or JPG.');
            return;
        }

        const maxSize = 50 * 1024 * 1024; // 50MB
        if (file.size > maxSize) {
            setUploadError('File too large. Maximum size is 50MB.');
            return;
        }

        try {
            setUploadingTo(kbId);
            setUploadProgress(20);
            setUploadError(null);

            setUploadProgress(50);
            const result = await uploadDocument(file, kbId);

            setUploadProgress(100);

            // Update knowledge base stats
            setKnowledgeBases(knowledgeBases.map(kb => {
                if (kb._id === kbId) {
                    return {
                        ...kb,
                        documentCount: kb.documentCount + 1,
                        chunkCount: kb.chunkCount + result.chunksCreated,
                    };
                }
                return kb;
            }));

            setTimeout(() => {
                setUploadingTo(null);
                setUploadProgress(0);
            }, 1000);

        } catch (err) {
            setUploadError('Failed to upload file');
            console.error('Error uploading file:', err);
            setUploadingTo(null);
            setUploadProgress(0);
        }

        // Reset file input
        e.target.value = '';
    };

    const startEditing = (kb: KnowledgeBase) => {
        setEditingKB(kb);
        setKbName(kb.name);
        setKbDescription(kb.description || '');
        setShowAddForm(true);
    };

    const resetForm = () => {
        setShowAddForm(false);
        setEditingKB(null);
        setKbName('');
        setKbDescription('');
        setFormError('');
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
                <Button onClick={fetchKnowledgeBases}>Retry</Button>
            </div>
        );
    }

    const totalDocs = knowledgeBases.reduce((acc, kb) => acc + kb.documentCount, 0);
    const totalChunks = knowledgeBases.reduce((acc, kb) => acc + kb.chunkCount, 0);

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-semibold">Knowledge Bases</h2>
                    <p className="text-sm text-muted-foreground">
                        Organize and manage your document collections for RAG
                    </p>
                </div>
                <Button className="gap-2" onClick={() => setShowAddForm(true)} disabled={showAddForm}>
                    <Plus className="h-4 w-4" />
                    Create Knowledge Base
                </Button>
            </div>

            {/* Stats */}
            <div className="grid gap-3 sm:grid-cols-3">
                <Card className="border-border/50">
                    <CardContent className="flex items-center gap-3 p-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <Database className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{knowledgeBases.length}</p>
                            <p className="text-xs text-muted-foreground">Knowledge Bases</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-border/50">
                    <CardContent className="flex items-center gap-3 p-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                            <FileText className="h-5 w-5 text-blue-500" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{totalDocs}</p>
                            <p className="text-xs text-muted-foreground">Documents</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-border/50">
                    <CardContent className="flex items-center gap-3 p-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                            <Layers className="h-5 w-5 text-green-500" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{totalChunks}</p>
                            <p className="text-xs text-muted-foreground">Chunks</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Upload Error */}
            {uploadError && (
                <Card className="border-destructive/50 bg-destructive/5">
                    <CardContent className="flex items-center justify-between p-3">
                        <div className="flex items-center gap-2 text-destructive">
                            <AlertCircle className="h-4 w-4" />
                            <span className="text-sm">{uploadError}</span>
                        </div>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setUploadError(null)}>
                            <X className="h-4 w-4" />
                        </Button>
                    </CardContent>
                </Card>
            )}

            {/* Add/Edit Form */}
            <AnimatePresence>
                {showAddForm && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="text-lg">
                                            {editingKB ? 'Edit Knowledge Base' : 'Create Knowledge Base'}
                                        </CardTitle>
                                        <CardDescription>
                                            A knowledge base is a collection of documents for RAG
                                        </CardDescription>
                                    </div>
                                    <Button variant="ghost" size="icon" onClick={resetForm}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={editingKB ? handleUpdateKB : handleAddKB} className="space-y-4">
                                    {formError && (
                                        <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                                            <AlertCircle className="h-4 w-4" />
                                            {formError}
                                        </div>
                                    )}

                                    <div className="space-y-2">
                                        <Label htmlFor="kbName">Name *</Label>
                                        <Input
                                            id="kbName"
                                            placeholder="e.g., Company Policies"
                                            value={kbName}
                                            onChange={(e) => setKbName(e.target.value)}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="kbDescription">Description (optional)</Label>
                                        <Textarea
                                            id="kbDescription"
                                            placeholder="What kind of documents will this knowledge base contain?"
                                            value={kbDescription}
                                            onChange={(e) => setKbDescription(e.target.value)}
                                            rows={3}
                                        />
                                    </div>

                                    <div className="flex gap-2">
                                        <Button type="submit" disabled={submitting}>
                                            {submitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                                            {editingKB ? 'Save Changes' : 'Create'}
                                        </Button>
                                        <Button type="button" variant="outline" onClick={resetForm}>
                                            Cancel
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Knowledge Bases List */}
            <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">Your Knowledge Bases</h3>

                {knowledgeBases.length === 0 ? (
                    <Card className="border-dashed">
                        <CardContent className="flex flex-col items-center justify-center py-8 text-center">
                            <Database className="h-10 w-10 text-muted-foreground/50 mb-3" />
                            <p className="text-sm font-medium">No knowledge bases yet</p>
                            <p className="text-xs text-muted-foreground mt-1">
                                Create your first knowledge base to start adding documents
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                        {knowledgeBases.map((kb, index) => (
                            <motion.div
                                key={kb._id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Card>
                                    <CardHeader className="pb-2">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                                    <Database className="h-5 w-5 text-primary" />
                                                </div>
                                                <div>
                                                    <CardTitle className="text-base">{kb.name}</CardTitle>
                                                    {kb.description && (
                                                        <CardDescription className="text-xs mt-1 line-clamp-1">
                                                            {kb.description}
                                                        </CardDescription>
                                                    )}
                                                </div>
                                            </div>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem onClick={() => startEditing(kb)}>
                                                        <Edit2 className="h-4 w-4 mr-2" />
                                                        Edit
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        className="text-destructive"
                                                        onClick={() => handleDeleteKB(kb._id)}
                                                    >
                                                        <Trash2 className="h-4 w-4 mr-2" />
                                                        Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <div className="flex gap-4 text-sm">
                                            <div className="flex items-center gap-1.5">
                                                <FileText className="h-4 w-4 text-muted-foreground" />
                                                <span>{kb.documentCount} docs</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Layers className="h-4 w-4 text-muted-foreground" />
                                                <span>{kb.chunkCount} chunks</span>
                                            </div>
                                        </div>

                                        {uploadingTo === kb._id ? (
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2 text-sm">
                                                    <Loader2 className="h-4 w-4 animate-spin" />
                                                    <span>Uploading...</span>
                                                </div>
                                                <Progress value={uploadProgress} className="h-2" />
                                            </div>
                                        ) : (
                                            <div>
                                                <input
                                                    type="file"
                                                    id={`upload-${kb._id}`}
                                                    className="hidden"
                                                    accept=".pdf,.txt,.png,.jpg,.jpeg"
                                                    onChange={(e) => handleFileUpload(kb._id, e)}
                                                />
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="w-full gap-2"
                                                    onClick={() => document.getElementById(`upload-${kb._id}`)?.click()}
                                                >
                                                    <Upload className="h-4 w-4" />
                                                    Upload Document
                                                </Button>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            {/* Info */}
            <Card className="bg-muted/30 border-border/50">
                <CardContent className="p-4">
                    <div className="flex gap-3">
                        <Database className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                        <div className="space-y-1">
                            <p className="text-sm font-medium">Supported File Types</p>
                            <ul className="text-xs text-muted-foreground space-y-1">
                                <li>• <strong>PDF:</strong> Documents, reports, papers (with OCR support)</li>
                                <li>• <strong>TXT:</strong> Plain text files</li>
                                <li>• <strong>Images:</strong> PNG, JPG (OCR will extract text)</li>
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
