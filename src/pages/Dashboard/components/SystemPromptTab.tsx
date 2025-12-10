import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MessageSquare, Plus, MoreHorizontal, Trash2, Edit, Check, Copy } from 'lucide-react';

const dummyPrompts = [
    {
        id: 1,
        name: 'Default Assistant',
        prompt: 'You are a helpful AI assistant specialized in analyzing documents. Always provide accurate, well-structured responses based on the provided context. If you cannot find relevant information, clearly state that.',
        active: true,
        created: '2024-11-15'
    },
    {
        id: 2,
        name: 'Technical Writer',
        prompt: 'You are a technical documentation expert. Help users understand complex technical concepts from documents in simple, clear language. Use bullet points and examples when helpful.',
        active: false,
        created: '2024-11-20'
    },
    {
        id: 3,
        name: 'Research Analyst',
        prompt: 'You are a research analyst. Focus on extracting key findings, statistics, and insights from academic and research documents. Always cite your sources.',
        active: false,
        created: '2024-12-01'
    },
];

export const SystemPromptTab = () => {
    const [prompts, setPrompts] = useState(dummyPrompts);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [newPrompt, setNewPrompt] = useState({ name: '', prompt: '' });

    const togglePromptActive = (id: number) => {
        setPrompts(prompts.map(p => ({
            ...p,
            active: p.id === id ? true : false
        })));
    };

    const handleEdit = (prompt: typeof dummyPrompts[0]) => {
        setEditingId(prompt.id);
        setNewPrompt({ name: prompt.name, prompt: prompt.prompt });
    };

    const handleSave = () => {
        if (editingId) {
            setPrompts(prompts.map(p =>
                p.id === editingId ? { ...p, name: newPrompt.name, prompt: newPrompt.prompt } : p
            ));
            setEditingId(null);
        } else {
            setPrompts([...prompts, { id: Date.now(), ...newPrompt, active: false, created: new Date().toISOString().split('T')[0] }]);
            setShowCreateForm(false);
        }
        setNewPrompt({ name: '', prompt: '' });
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-xl font-semibold">System Prompts</h2>
                    <p className="text-sm text-muted-foreground">Create and manage system prompts for your AI assistant</p>
                </div>
                <Button className="gap-2" onClick={() => setShowCreateForm(true)}>
                    <Plus className="h-4 w-4" />
                    Create Prompt
                </Button>
            </div>

            {/* Create/Edit Form */}
            {(showCreateForm || editingId) && (
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">{editingId ? 'Edit Prompt' : 'Create New Prompt'}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="promptName">Prompt Name</Label>
                            <Input id="promptName" placeholder="e.g., Technical Assistant" value={newPrompt.name} onChange={(e) => setNewPrompt({ ...newPrompt, name: e.target.value })} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="promptContent">System Prompt</Label>
                            <Textarea id="promptContent" placeholder="Enter your system prompt..." rows={5} value={newPrompt.prompt} onChange={(e) => setNewPrompt({ ...newPrompt, prompt: e.target.value })} />
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={handleSave}>{editingId ? 'Save Changes' : 'Create Prompt'}</Button>
                            <Button variant="outline" onClick={() => { setShowCreateForm(false); setEditingId(null); setNewPrompt({ name: '', prompt: '' }); }}>Cancel</Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Prompts List */}
            <div className="grid gap-4">
                {prompts.map((prompt) => (
                    <Card key={prompt.id} className={prompt.active ? 'border-primary' : ''}>
                        <CardContent className="p-4">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-start gap-4 flex-1">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                                        <MessageSquare className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-medium">{prompt.name}</h3>
                                            {prompt.active && <Badge>Active</Badge>}
                                        </div>
                                        <p className="text-sm text-muted-foreground line-clamp-2">{prompt.prompt}</p>
                                        <p className="text-xs text-muted-foreground mt-2">Created: {prompt.created}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    {!prompt.active && (
                                        <Button variant="outline" size="sm" onClick={() => togglePromptActive(prompt.id)}>
                                            <Check className="h-4 w-4 mr-1" />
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
                                            <DropdownMenuItem onClick={() => handleEdit(prompt)}><Edit className="h-4 w-4 mr-2" />Edit</DropdownMenuItem>
                                            <DropdownMenuItem><Copy className="h-4 w-4 mr-2" />Duplicate</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive"><Trash2 className="h-4 w-4 mr-2" />Delete</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};
