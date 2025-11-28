import { GroupType, ParamType } from "../Types";

const API_URL = "http://192.168.10.1";

export interface ParamResponseType {
    id: number;
    name: string;
    value: number;
    type: number;
    maxValue: number;
}

export interface GroupResponseType {
    id: number;
    name: string;
    brightnessParam: number;
    speedParam: number;
    params: ParamResponseType[];
}

export interface PatternResponseType {
    id: number;
    name: string;
}

export interface FetchGroupsResponseType {
    groups: GroupResponseType[];
}

export interface FetchPatternsResponseType {
    patterns: PatternResponseType[];
}

export const fetchGroupsApi = async (): Promise<FetchGroupsResponseType> => {
    const controller = new AbortController();
    const timeoutMs = 1000;

    const timeoutId = setTimeout(() => controller.abort(), timeoutMs); // 3 second timeout
    try {
        console.log(`📡 Making API call to: ${API_URL}/groups/config`);
        const response = await fetch(`${API_URL}/groups/config`, { signal: controller.signal });
        clearTimeout(timeoutId);

        console.log(`📈 Response status: ${response.status}`)
        if (!response.ok) {
            const errorText = await response.text();
            console.error(`💥 API error response:`, errorText);
            throw new Error(`HTTP ${response.status}: ${errorText || 'Unknown error'}`);
        }

        console.log(`📈 Response status: ${response.status}`);
        console.log(`🔍 Response headers:`, response.headers);

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`💥 API error response:`, errorText);
            throw new Error(`HTTP ${response.status}: ${errorText || 'Unknown error'}`);
        }

        console.log(`✅ API call completed successfully`);
        return response.json();
    } catch (error) {
        clearTimeout(timeoutId);
        if (error.name === 'AbortError') {
            console.error('⏰ Request timed out');
            throw new Error(`Request timed out after ${timeoutMs} milliseconds`);
        }
        throw error;
    }

}

export const updateGroupApi = async (id: number, updatedGroup: Partial<GroupType>): Promise<void> => {
    const controller = new AbortController();
    const timeoutMs = 1000;
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs); // 5 second timeout

    try {
        console.log(`📡 Making API call to: ${API_URL}/groups`);
        console.log(`📦 Sending data:`, JSON.stringify(updatedGroup));

        const response = await fetch(`${API_URL}/groups`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedGroup),
            signal: controller.signal
        });
        clearTimeout(timeoutId);

        console.log(`📈 Response status: ${response.status}`);
        console.log(`🔍 Response headers:`, response.headers);

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`💥 API error response:`, errorText);
            throw new Error(`HTTP ${response.status}: ${errorText || 'Unknown error'}`);
        }

        console.log(`✅ API call completed successfully`);
    } catch (error) {
        clearTimeout(timeoutId);

        if (error.name === 'AbortError') {
            console.error('⏰ Request timed out');
            throw new Error(`Request timed out after ${timeoutMs} milliseconds`);
        }
        throw error;
    }
};

export const fetchPatternsApi = async (): Promise<FetchPatternsResponseType> => {
    const controller = new AbortController();
    const timeoutMs = 1000;
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs); // 5 second timeout
    try {
        console.log(`📡 Making API call to: ${API_URL}/patterns`);
        const response = await fetch(`${API_URL}/patterns`, {
            method: "GET",
            signal: controller.signal
        });
        clearTimeout(timeoutId);

        console.log(`📈 Response status: ${response.status}`)
        if (!response.ok) {
            const errorText = await response.text();
            console.error(`💥 API error response:`, errorText);
            throw new Error(`HTTP ${response.status}: ${errorText || 'Unknown error'}`);
        }

        console.log(`📈 Response status: ${response.status}`);
        console.log(`🔍 Response headers:`, response.headers);

        console.log(`✅ API call completed successfully`);
        return response.json();
    } catch (error) {
        clearTimeout(timeoutId);
        if (error.name === 'AbortError') {
            console.error('⏰ Request timed out');
            throw new Error(`Request timed out after ${timeoutMs} milliseconds`);
        }
        throw error;
    }
}   

export const updatePatternApi = async (groupId: number, patternId: number): Promise<GroupResponseType> => {
    const controller = new AbortController();
    const timeoutMs = 1000;
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs); // 5 second timeout

    try {
        const body = { groupId, patternId };
        console.log(`📡 Making API call to: ${API_URL}/groups/pattern `);
        console.log(`📦 Sending data:`, JSON.stringify(body));
        const response = await fetch(`${API_URL}/groups/pattern`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body),
            signal: controller.signal
        });
        clearTimeout(timeoutId);
        console.log(`📈 Response status: ${response.status}`);
        console.log(`🔍 Response headers:`, response.headers);
        
        if (!response.ok) { 
            const errorText = await response.text();
            console.error(`💥 API error response:`, errorText);
            throw new Error(`HTTP ${response.status}: ${errorText || 'Unknown error'}`);
        }

        console.log(`✅ API call completed successfully`);
        return response.json();
    } catch (error) {
        clearTimeout(timeoutId);

        if (error.name === 'AbortError') {
            console.error('⏰ Request timed out');
            throw new Error(`Request timed out after ${timeoutMs} milliseconds`);
        }
        throw error;
    }
}