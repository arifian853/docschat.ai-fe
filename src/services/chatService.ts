import axios from 'axios';

// Backend AI URL (separate from main backend)
const AI_API_URL = import.meta.env.VITE_AI_API_URL || 'http://localhost:8000';

// Create axios instance for AI backend
const aiApi = axios.create({
    baseURL: AI_API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
aiApi.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export type LLMProvider = 'google' | 'groq' | 'openrouter' | 'openai';

export interface ChatMessage {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

export interface ChatRequest {
    message: string;
    conversation_id?: string;
    provider: LLMProvider;
    model?: string;
    system_prompt_id?: string;
    knowledge_base_ids?: string[];
    stream?: boolean;
}

export interface ChatResponse {
    message: string;
    conversationId: string;
    sources: Array<{
        chunkId: string;
        documentId: string;
        score: number;
    }>;
    tokensUsed: number;
    model: string;
    provider: string;
}

export interface ProviderModel {
    id: string;
    name: string;
    description: string;
    contextLength: number;
    supportsVision: boolean;
    supportsFunctionCalling: boolean;
}

export interface DocumentUploadResult {
    documentId: string;
    filename: string;
    chunksCreated: number;
    processingTimeSeconds: number;
    status: string;
}

// Send a chat message (quick response)
export const sendMessage = async (data: ChatRequest): Promise<ChatResponse> => {
    const response = await aiApi.post('/api/chat/', data);
    return response.data.data;
};

// Send a chat message with agentic RAG (thorough response)
export const sendAgenticMessage = async (
    data: ChatRequest,
    includeTrace: boolean = false
): Promise<ChatResponse & { trace?: unknown }> => {
    const response = await aiApi.post(`/api/chat/agentic?include_trace=${includeTrace}`, data);
    return response.data.data;
};

// Stream chat response
export const streamMessage = async (
    data: ChatRequest,
    onChunk: (chunk: string) => void,
    onComplete: (sources: ChatResponse['sources']) => void,
    onError: (error: Error) => void
): Promise<void> => {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${AI_API_URL}/api/chat/stream`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token ? `Bearer ${token}` : '',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) {
            throw new Error('No reader available');
        }

        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
                if (line.startsWith('data: ')) {
                    try {
                        const data = JSON.parse(line.slice(6));
                        if (data.is_final) {
                            onComplete(data.sources || []);
                        } else {
                            onChunk(data.content);
                        }
                    } catch {
                        // Ignore parse errors
                    }
                }
            }
        }
    } catch (error) {
        onError(error as Error);
    }
};

// Get available LLM providers
export const getProviders = async (): Promise<Array<{ id: string; name: string }>> => {
    const response = await aiApi.get('/api/models/providers');
    return response.data.data;
};

// Get models for a provider
export const getProviderModels = async (providerId: string): Promise<ProviderModel[]> => {
    const response = await aiApi.get(`/api/models/providers/${providerId}`);
    return response.data.data;
};

// Get all models grouped by provider
export const getAllModels = async (): Promise<Record<string, ProviderModel[]>> => {
    const response = await aiApi.get('/api/models/');
    return response.data.data;
};

// Upload a document to a knowledge base
export const uploadDocument = async (
    file: File,
    knowledgeBaseId: string
): Promise<DocumentUploadResult> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('knowledge_base_id', knowledgeBaseId);

    const response = await aiApi.post('/api/documents/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data.data;
};

// Delete a document
export const deleteDocument = async (
    knowledgeBaseId: string,
    documentId: string
): Promise<void> => {
    await aiApi.delete(`/api/documents/${knowledgeBaseId}/${documentId}`);
};

// Search in knowledge bases
export const searchKnowledgeBases = async (
    query: string,
    knowledgeBaseIds: string[],
    topK: number = 10
): Promise<Array<{ chunkId: string; documentId: string; content: string; score: number }>> => {
    const response = await aiApi.post('/api/search/', {
        query,
        knowledge_base_ids: knowledgeBaseIds,
        top_k: topK,
        rerank: true,
    });
    return response.data.data.results;
};

export default {
    sendMessage,
    sendAgenticMessage,
    streamMessage,
    getProviders,
    getProviderModels,
    getAllModels,
    uploadDocument,
    deleteDocument,
    searchKnowledgeBases,
};
