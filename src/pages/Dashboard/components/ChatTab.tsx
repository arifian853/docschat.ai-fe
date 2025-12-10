import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Bot, User, Plus } from 'lucide-react';

const dummyChats = [
    { id: 1, title: 'Financial Analysis', preview: 'What were the Q4 revenue highlights?', date: 'Today' },
    { id: 2, title: 'Project Review', preview: 'Summarize the project timeline', date: 'Yesterday' },
    { id: 3, title: 'Research Summary', preview: 'Key findings from the paper', date: '2 days ago' },
];

const dummyMessages = [
    { id: 1, role: 'assistant', content: 'Hello! I have access to 4 documents in your knowledge base. How can I help you today?' },
    { id: 2, role: 'user', content: 'What are the key highlights from the Q4 financial report?' },
    { id: 3, role: 'assistant', content: 'Based on the Q4 Financial Report, here are the key highlights:\n\n**Revenue Growth:** Total revenue increased by 23% YoY, reaching $45.2M\n\n**Key Metrics:**\n• Customer acquisition up 15%\n• Retention rate improved to 94%\n• Operating margin expanded to 18%\n\nWould you like me to dive deeper into any specific area?' },
];

export const ChatTab = () => {
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState(dummyMessages);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;
        const newMessage = { id: messages.length + 1, role: 'user', content: message };
        setMessages([...messages, newMessage]);
        setMessage('');
        setTimeout(() => {
            setMessages(prev => [...prev, { id: prev.length + 1, role: 'assistant', content: 'I\'m processing your request. This is a demo response.' }]);
        }, 1000);
    };

    return (
        <div className="flex h-[calc(100vh-8rem)] overflow-hidden">
            {/* Chat History Sidebar */}
            <div className="hidden w-64 flex-col border-r border-border/50 md:flex">
                <div className="p-3">
                    <Button className="w-full gap-2" size="sm">
                        <Plus className="h-4 w-4" />
                        New Chat
                    </Button>
                </div>
                <ScrollArea className="flex-1">
                    <div className="p-3 space-y-1">
                        {dummyChats.map((chat) => (
                            <button key={chat.id} className="w-full rounded-lg p-3 text-left transition-colors hover:bg-muted">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium truncate">{chat.title}</span>
                                    <span className="text-xs text-muted-foreground">{chat.date}</span>
                                </div>
                                <p className="text-xs text-muted-foreground truncate mt-1">{chat.preview}</p>
                            </button>
                        ))}
                    </div>
                </ScrollArea>
            </div>

            {/* Chat Area */}
            <div className="flex flex-1 flex-col">
                <ScrollArea className="flex-1 p-4">
                    <div className="space-y-4">
                        {messages.map((msg, index) => (
                            <motion.div
                                key={msg.id}
                                className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05, duration: 0.3 }}
                            >
                                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${msg.role === 'assistant' ? 'bg-primary' : 'bg-muted'}`}>
                                    {msg.role === 'assistant' ? <Bot className="h-4 w-4 text-primary-foreground" /> : <User className="h-4 w-4" />}
                                </div>
                                <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </ScrollArea>
                <form onSubmit={handleSendMessage} className="border-t border-border/50 p-4">
                    <div className="flex items-center gap-2 rounded-xl border border-border bg-background p-2">
                        <Input
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Ask anything about your documents..."
                            className="flex-1 border-0 bg-transparent focus-visible:ring-0"
                        />
                        <Button type="submit" size="icon" className="h-9 w-9 shrink-0">
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                    <p className="mt-2 text-center text-xs text-muted-foreground">AI can make mistakes. Verify important information.</p>
                </form>
            </div>
        </div>
    );
};
