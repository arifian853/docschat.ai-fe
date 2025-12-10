import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import {
    Send, Bot, User, Loader2, Sparkles, Database, Settings2,
    AlertCircle, ChevronDown, BookOpen, Zap, RefreshCw
} from 'lucide-react';
import {
    sendMessage,
    sendAgenticMessage,
    streamMessage,
    getProviders,
    getProviderModels,
    type LLMProvider,
    type ProviderModel
} from '@/services/chatService';
import { getKnowledgeBases, type KnowledgeBase } from '@/services/knowledgeBaseService';
import { getPrompts, type SystemPrompt } from '@/services/promptService';
import ReactMarkdown from 'react-markdown';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    sources?: Array<{ chunkId: string; documentId: string; score: number }>;
    model?: string;
    provider?: string;
    timestamp: Date;
    isStreaming?: boolean;
}

export const ChatTab = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Settings
    const [showSettings, setShowSettings] = useState(false);
    const [selectedProvider, setSelectedProvider] = useState<LLMProvider>('google');
    const [selectedModel, setSelectedModel] = useState<string>('');
    const [selectedKnowledgeBases, setSelectedKnowledgeBases] = useState<string[]>([]);
    const [useAgentic, setUseAgentic] = useState(false);
    const [useStreaming] = useState(true);

    // Data
    const [providers, setProviders] = useState<Array<{ id: string; name: string }>>([]);
    const [models, setModels] = useState<ProviderModel[]>([]);
    const [knowledgeBases, setKnowledgeBases] = useState<KnowledgeBase[]>([]);
    const [prompts, setPrompts] = useState<SystemPrompt[]>([]);

    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        loadInitialData();
    }, []);

    useEffect(() => {
        if (selectedProvider) {
            loadModels(selectedProvider);
        }
    }, [selectedProvider]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const loadInitialData = async () => {
        try {
            const [providersData, kbData, promptsData] = await Promise.all([
                getProviders().catch(() => [{ id: 'google', name: 'Google Gemini' }]),
                getKnowledgeBases().catch(() => []),
                getPrompts().catch(() => []),
            ]);
            setProviders(providersData);
            setKnowledgeBases(kbData);
            setPrompts(promptsData);
        } catch (err) {
            console.error('Error loading initial data:', err);
        }
    };

    const loadModels = async (providerId: string) => {
        try {
            const modelsData = await getProviderModels(providerId);
            setModels(modelsData);
            if (modelsData.length > 0 && !selectedModel) {
                setSelectedModel(modelsData[0].id);
            }
        } catch (err) {
            console.error('Error loading models:', err);
            setModels([]);
        }
    };

    const scrollToBottom = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleSend = async () => {
        if (!inputValue.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: inputValue.trim(),
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);
        setError(null);

        // Create placeholder for assistant message
        const assistantId = (Date.now() + 1).toString();
        setMessages(prev => [...prev, {
            id: assistantId,
            role: 'assistant',
            content: '',
            timestamp: new Date(),
            isStreaming: useStreaming && !useAgentic,
        }]);

        const activePrompt = prompts.find(p => p.isActive);

        try {
            if (useStreaming && !useAgentic) {
                // Streaming response
                await streamMessage(
                    {
                        message: userMessage.content,
                        provider: selectedProvider,
                        model: selectedModel,
                        knowledge_base_ids: selectedKnowledgeBases,
                        system_prompt_id: activePrompt?._id,
                    },
                    (chunk) => {
                        setMessages(prev => prev.map(msg =>
                            msg.id === assistantId
                                ? { ...msg, content: msg.content + chunk }
                                : msg
                        ));
                    },
                    (sources) => {
                        setMessages(prev => prev.map(msg =>
                            msg.id === assistantId
                                ? {
                                    ...msg,
                                    sources,
                                    isStreaming: false,
                                    model: selectedModel,
                                    provider: selectedProvider,
                                }
                                : msg
                        ));
                    },
                    (err) => {
                        setError(err.message);
                        setMessages(prev => prev.filter(msg => msg.id !== assistantId));
                    }
                );
            } else if (useAgentic) {
                // Agentic response
                const response = await sendAgenticMessage({
                    message: userMessage.content,
                    provider: selectedProvider,
                    model: selectedModel,
                    knowledge_base_ids: selectedKnowledgeBases,
                    system_prompt_id: activePrompt?._id,
                }, false);

                setMessages(prev => prev.map(msg =>
                    msg.id === assistantId
                        ? {
                            ...msg,
                            content: response.message,
                            sources: response.sources,
                            model: response.model,
                            provider: response.provider,
                            isStreaming: false,
                        }
                        : msg
                ));
            } else {
                // Normal response
                const response = await sendMessage({
                    message: userMessage.content,
                    provider: selectedProvider,
                    model: selectedModel,
                    knowledge_base_ids: selectedKnowledgeBases,
                    system_prompt_id: activePrompt?._id,
                });

                setMessages(prev => prev.map(msg =>
                    msg.id === assistantId
                        ? {
                            ...msg,
                            content: response.message,
                            sources: response.sources,
                            model: response.model,
                            provider: response.provider,
                            isStreaming: false,
                        }
                        : msg
                ));
            }
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to send message';
            setError(errorMessage);
            setMessages(prev => prev.filter(msg => msg.id !== assistantId));
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const toggleKnowledgeBase = (kbId: string) => {
        setSelectedKnowledgeBases(prev =>
            prev.includes(kbId)
                ? prev.filter(id => id !== kbId)
                : [...prev, kbId]
        );
    };

    const clearChat = () => {
        setMessages([]);
        setError(null);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-12rem)]">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                        <Bot className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold">AI Chat</h2>
                        <p className="text-xs text-muted-foreground">
                            {useAgentic ? 'Agentic RAG Mode' : 'Standard Mode'} • {selectedProvider}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant={useAgentic ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => setUseAgentic(!useAgentic)}
                                    className="gap-2"
                                >
                                    <Sparkles className="h-4 w-4" />
                                    Agentic
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p className="text-xs">
                                    {useAgentic
                                        ? 'Using full agentic pipeline (plan → verify → refine)'
                                        : 'Click to enable agentic mode for more thorough responses'}
                                </p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowSettings(!showSettings)}
                        className="gap-2"
                    >
                        <Settings2 className="h-4 w-4" />
                        <ChevronDown className={`h-3 w-3 transition-transform ${showSettings ? 'rotate-180' : ''}`} />
                    </Button>
                    {messages.length > 0 && (
                        <Button variant="ghost" size="sm" onClick={clearChat}>
                            <RefreshCw className="h-4 w-4" />
                        </Button>
                    )}
                </div>
            </div>

            {/* Settings Panel */}
            <AnimatePresence>
                {showSettings && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="py-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 border-b">
                            {/* Provider */}
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-muted-foreground">Provider</label>
                                <Select
                                    value={selectedProvider}
                                    onValueChange={(v) => {
                                        setSelectedProvider(v as LLMProvider);
                                        setSelectedModel('');
                                    }}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {providers.map(p => (
                                            <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Model */}
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-muted-foreground">Model</label>
                                <Select value={selectedModel} onValueChange={setSelectedModel}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select model..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {models.map(m => (
                                            <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Knowledge Bases */}
                            <div className="space-y-2 sm:col-span-2 lg:col-span-1">
                                <label className="text-xs font-medium text-muted-foreground">
                                    Knowledge Bases ({selectedKnowledgeBases.length} selected)
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {knowledgeBases.length === 0 ? (
                                        <span className="text-xs text-muted-foreground">No knowledge bases available</span>
                                    ) : (
                                        knowledgeBases.map(kb => (
                                            <Badge
                                                key={kb._id}
                                                variant={selectedKnowledgeBases.includes(kb._id) ? 'default' : 'outline'}
                                                className="cursor-pointer"
                                                onClick={() => toggleKnowledgeBase(kb._id)}
                                            >
                                                <Database className="h-3 w-3 mr-1" />
                                                {kb.name}
                                            </Badge>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Error Banner */}
            {error && (
                <div className="flex items-center gap-2 p-3 my-2 rounded-lg bg-destructive/10 text-destructive text-sm">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                    <Button variant="ghost" size="sm" className="ml-auto" onClick={() => setError(null)}>
                        Dismiss
                    </Button>
                </div>
            )}

            {/* Messages */}
            <ScrollArea className="flex-1 py-4">
                {messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                            <Bot className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold">Start a conversation</h3>
                        <p className="text-sm text-muted-foreground max-w-md mt-2">
                            Ask questions about your documents or anything else.
                            {selectedKnowledgeBases.length > 0 && (
                                <span className="block mt-1 text-primary">
                                    <Database className="h-3 w-3 inline mr-1" />
                                    RAG enabled with {selectedKnowledgeBases.length} knowledge base(s)
                                </span>
                            )}
                        </p>
                        {useAgentic && (
                            <Badge variant="secondary" className="mt-3 gap-1">
                                <Sparkles className="h-3 w-3" />
                                Agentic mode: More thorough but slower
                            </Badge>
                        )}
                    </div>
                ) : (
                    <div className="space-y-4 px-1">
                        {messages.map((message) => (
                            <motion.div
                                key={message.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}
                            >
                                {message.role === 'assistant' && (
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
                                        <Bot className="h-4 w-4 text-primary-foreground" />
                                    </div>
                                )}
                                <div className={`max-w-[80%] ${message.role === 'user' ? 'order-first' : ''}`}>
                                    <Card className={message.role === 'user' ? 'bg-primary text-primary-foreground' : ''}>
                                        <CardContent className="p-3">
                                            {message.role === 'assistant' && !message.content && message.isStreaming ? (
                                                <div className="flex items-center gap-2 text-muted-foreground">
                                                    <Loader2 className="h-4 w-4 animate-spin" />
                                                    <span className="text-sm">Thinking...</span>
                                                </div>
                                            ) : message.role === 'assistant' ? (
                                                <div className="prose prose-sm dark:prose-invert max-w-none">
                                                    <ReactMarkdown>{message.content}</ReactMarkdown>
                                                </div>
                                            ) : (
                                                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                            )}

                                            {message.isStreaming && message.content && (
                                                <span className="inline-block w-2 h-4 bg-primary animate-pulse ml-0.5" />
                                            )}
                                        </CardContent>
                                    </Card>

                                    {/* Sources */}
                                    {message.sources && message.sources.length > 0 && (
                                        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                                            <BookOpen className="h-3 w-3" />
                                            <span>{message.sources.length} source(s) used</span>
                                        </div>
                                    )}

                                    {/* Model info */}
                                    {message.role === 'assistant' && message.model && (
                                        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                            <Zap className="h-3 w-3" />
                                            <span>{message.model}</span>
                                        </div>
                                    )}
                                </div>
                                {message.role === 'user' && (
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                                        <User className="h-4 w-4" />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                        <div ref={scrollRef} />
                    </div>
                )}
            </ScrollArea>

            {/* Input */}
            <div className="pt-4 border-t">
                <div className="flex gap-2">
                    <Input
                        placeholder={isLoading ? "Waiting for response..." : "Type your message..."}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={isLoading}
                        className="flex-1"
                    />
                    <Button onClick={handleSend} disabled={!inputValue.trim() || isLoading}>
                        {isLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <Send className="h-4 w-4" />
                        )}
                    </Button>
                </div>
                <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                    <span>Enter to send • Shift+Enter for new line</span>
                    <div className="flex items-center gap-2">
                        {selectedKnowledgeBases.length > 0 && (
                            <Badge variant="outline" className="text-xs gap-1">
                                <Database className="h-3 w-3" />
                                RAG
                            </Badge>
                        )}
                        {useAgentic && (
                            <Badge variant="outline" className="text-xs gap-1">
                                <Sparkles className="h-3 w-3" />
                                Agentic
                            </Badge>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
