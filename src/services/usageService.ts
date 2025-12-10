import api from './api';

export interface UsageRecord {
    _id: string;
    date: string;
    queries: number;
    tokensUsed: number;
    documentsProcessed: number;
}

export interface UsageSummary {
    totalQueries: number;
    totalTokens: number;
    totalDocuments: number;
    dailyUsage: UsageRecord[];
}

// Get usage records for the current user
export const getUsage = async (): Promise<UsageRecord[]> => {
    const response = await api.get('/usage');
    return response.data.data || response.data;
};

// Get usage summary
export const getUsageSummary = async (): Promise<UsageSummary> => {
    const response = await api.get('/usage/summary');
    return response.data.data || response.data;
};

export default {
    getUsage,
    getUsageSummary,
};
