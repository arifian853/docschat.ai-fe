import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MessageSquare, Plus, MoreHorizontal, Trash2, Edit2, Star, AlertCircle, X, Loader2, Check } from 'lucide-react';
import { getPrompts, createPrompt, updatePrompt, deletePrompt, activatePrompt, type SystemPrompt } from '@/services/promptService';

export const SystemPromptTab = () => {
    const [prompts, setPrompts] = useState<SystemPrompt[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingPrompt, setEditingPrompt] = useState<SystemPrompt | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Form state
    const [promptName, setPromptName] = useState('');
    const [promptContent, setPromptContent] = useState('');
    const [formError, setFormError] = useState('');

    useEffect(() => {
        fetchPrompts();
    }, []);

    const fetchPrompts = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getPrompts();
            setPrompts(data);
        } catch (err) {
            setError('Failed to load prompts');
            console.error('Error fetching prompts:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddPrompt = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormError('');

        if (!promptName.trim()) {
            setFormError('Please enter a name');
            return;
        }
        if (!promptContent.trim()) {
            setFormError('Please enter prompt content');
            return;
        }

        try {
            setSubmitting(true);
            const newPrompt = await createPrompt({
                name: promptName,
                prompt: promptContent,
            });
            setPrompts([newPrompt, ...prompts]);
            resetForm();
        } catch (err) {
            setFormError('Failed to create prompt');
            console.error('Error creating prompt:', err);
        } finally {
            setSubmitting(false);
        }
    };

    const handleUpdatePrompt = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingPrompt) return;
        setFormError('');

        if (!promptName.trim()) {
            setFormError('Please enter a name');
            return;
        }
        if (!promptContent.trim()) {
            setFormError('Please enter prompt content');
            return;
        }

        try {
            setSubmitting(true);
            const updated = await updatePrompt(editingPrompt._id, {
                name: promptName,
                prompt: promptContent,
            });
            setPrompts(prompts.map(p => p._id === updated._id ? updated : p));
            resetForm();
        } catch (err) {
            setFormError('Failed to update prompt');
            console.error('Error updating prompt:', err);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeletePrompt = async (id: string) => {
        try {
            await deletePrompt(id);
            setPrompts(prompts.filter(p => p._id !== id));
        } catch (err) {
            console.error('Error deleting prompt:', err);
        }
    };

    const handleActivatePrompt = async (id: string) => {
        try {
            await activatePrompt(id);
            setPrompts(prompts.map(p => ({
                ...p,
                isActive: p._id === id,
            })));
        } catch (err) {
            console.error('Error activating prompt:', err);
        }
    };

    const startEditing = (prompt: SystemPrompt) => {
        setEditingPrompt(prompt);
        setPromptName(prompt.name);
        setPromptContent(prompt.prompt);
        setShowAddForm(true);
    };

    const resetForm = () => {
        setShowAddForm(false);
        setEditingPrompt(null);
        setPromptName('');
        setPromptContent('');
        setFormError('');
    };

    // Preset templates
    const presetTemplates = [
        {
            name: 'Helpful Assistant',
            prompt: 'You are a helpful, harmless, and honest AI assistant. Answer questions accurately based on the provided context. If you don\'t know something, say so clearly.',
        },
        {
            name: 'Technical Expert',
            prompt: 'You are a technical expert assistant. Provide detailed, accurate technical explanations. Use code examples when appropriate. Focus on best practices and modern approaches.',
        },
        {
            name: 'Research Analyst',
            prompt: 'You are a research analyst assistant. Analyze information thoroughly, cite sources when available, and provide balanced perspectives. Focus on accuracy and evidence-based insights.',
        },
    ];

    const applyTemplate = (template: typeof presetTemplates[0]) => {
        setPromptName(template.name);
        setPromptContent(template.prompt);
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
                <Button onClick={fetchPrompts}>Retry</Button>
            </div>
        );
    }

    const activePrompt = prompts.find(p => p.isActive);

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-semibold">System Prompts</h2>
                    <p className="text-sm text-muted-foreground">
                        Configure how the AI assistant behaves
                    </p>
                </div>
                <Button className="gap-2" onClick={() => setShowAddForm(true)} disabled={showAddForm}>
                    <Plus className="h-4 w-4" />
                    Create Prompt
                </Button>
            </div>

            {/* Active Prompt Banner */}
            {activePrompt && (
                <Card className="border-primary/50 bg-primary/5">
                    <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                            <Star className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className="font-medium">Active Prompt:</h3>
                                    <Badge variant="default">{activePrompt.name}</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                    {activePrompt.prompt}
                                </p>
                            </div>
                        </div>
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
                                            {editingPrompt ? 'Edit Prompt' : 'Create System Prompt'}
                                        </CardTitle>
                                        <CardDescription>
                                            Define how the AI assistant should behave
                                        </CardDescription>
                                    </div>
                                    <Button variant="ghost" size="icon" onClick={resetForm}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={editingPrompt ? handleUpdatePrompt : handleAddPrompt} className="space-y-4">
                                    {formError && (
                                        <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                                            <AlertCircle className="h-4 w-4" />
                                            {formError}
                                        </div>
                                    )}

                                    {!editingPrompt && (
                                        <div className="space-y-2">
                                            <Label>Quick Templates</Label>
                                            <div className="flex flex-wrap gap-2">
                                                {presetTemplates.map((template) => (
                                                    <Button
                                                        key={template.name}
                                                        type="button"
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => applyTemplate(template)}
                                                    >
                                                        {template.name}
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div className="space-y-2">
                                        <Label htmlFor="promptName">Name *</Label>
                                        <Input
                                            id="promptName"
                                            placeholder="e.g., Research Assistant"
                                            value={promptName}
                                            onChange={(e) => setPromptName(e.target.value)}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="promptContent">System Prompt *</Label>
                                        <Textarea
                                            id="promptContent"
                                            placeholder="You are a helpful AI assistant that..."
                                            value={promptContent}
                                            onChange={(e) => setPromptContent(e.target.value)}
                                            rows={6}
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            This prompt will be used to guide the AI's behavior in all conversations
                                        </p>
                                    </div>

                                    <div className="flex gap-2">
                                        <Button type="submit" disabled={submitting}>
                                            {submitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                                            {editingPrompt ? 'Save Changes' : 'Create Prompt'}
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

            {/* Prompts List */}
            <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">Your Prompts</h3>

                {prompts.length === 0 ? (
                    <Card className="border-dashed">
                        <CardContent className="flex flex-col items-center justify-center py-8 text-center">
                            <MessageSquare className="h-10 w-10 text-muted-foreground/50 mb-3" />
                            <p className="text-sm font-medium">No prompts created yet</p>
                            <p className="text-xs text-muted-foreground mt-1">
                                Create your first system prompt to customize AI behavior
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid gap-3">
                        {prompts.map((prompt, index) => (
                            <motion.div
                                key={prompt._id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Card className={prompt.isActive ? 'border-primary/50' : ''}>
                                    <CardContent className="p-4">
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex items-start gap-3 flex-1 min-w-0">
                                                <div className={`flex h-10 w-10 items-center justify-center rounded-lg shrink-0 ${prompt.isActive ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                                    <MessageSquare className="h-5 w-5" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2">
                                                        <h3 className="font-medium">{prompt.name}</h3>
                                                        {prompt.isActive && (
                                                            <Badge variant="default" className="text-xs">
                                                                <Check className="h-3 w-3 mr-1" />
                                                                Active
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                                        {prompt.prompt}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground mt-2">
                                                        Updated: {new Date(prompt.updatedAt).toLocaleDateString()}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {!prompt.isActive && (
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => handleActivatePrompt(prompt._id)}
                                                    >
                                                        Activate
                                                    </Button>
                                                )}
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon">
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem onClick={() => startEditing(prompt)}>
                                                            <Edit2 className="h-4 w-4 mr-2" />
                                                            Edit
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem
                                                            className="text-destructive"
                                                            onClick={() => handleDeletePrompt(prompt._id)}
                                                        >
                                                            <Trash2 className="h-4 w-4 mr-2" />
                                                            Delete
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
