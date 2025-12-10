import api from './api';

export interface KnowledgeBase {
    _id: string;
    name: string;
    description?: string;
    documentCount: number;
    chunkCount: number;
    createdAt: string;
    updatedAt: string;
}

export interface KnowledgeBaseStats {
    totalKnowledgeBases: number;
    totalDocuments: number;
    totalChunks: number;
}

export interface CreateKnowledgeBaseData {
    name: string;
    description?: string;
}

export interface UpdateKnowledgeBaseData {
    name?: string;
    description?: string;
}

// Get all knowledge bases for the current user
export const getKnowledgeBases = async (): Promise<KnowledgeBase[]> => {
    const response = await api.get('/knowledge-bases');
    return response.data.data || response.data;
};

// Get a single knowledge base
export const getKnowledgeBase = async (id: string): Promise<KnowledgeBase> => {
    const response = await api.get(`/knowledge-bases/${id}`);
    return response.data.data || response.data;
};

// Create a new knowledge base
export const createKnowledgeBase = async (data: CreateKnowledgeBaseData): Promise<KnowledgeBase> => {
    const response = await api.post('/knowledge-bases', data);
    return response.data.data || response.data;
};

// Update a knowledge base
export const updateKnowledgeBase = async (id: string, data: UpdateKnowledgeBaseData): Promise<KnowledgeBase> => {
    const response = await api.put(`/knowledge-bases/${id}`, data);
    return response.data.data || response.data;
};

// Delete a knowledge base
export const deleteKnowledgeBase = async (id: string): Promise<void> => {
    await api.delete(`/knowledge-bases/${id}`);
};

// Get knowledge base stats
export const getKnowledgeBaseStats = async (): Promise<KnowledgeBaseStats> => {
    const response = await api.get('/knowledge-bases/stats');
    return response.data.data || response.data;
};

export default {
    getKnowledgeBases,
    getKnowledgeBase,
    createKnowledgeBase,
    updateKnowledgeBase,
    deleteKnowledgeBase,
    getKnowledgeBaseStats,
};
