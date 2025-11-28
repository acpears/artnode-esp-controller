import { GroupType, ParamType, PatternType } from "../Types";
import { FetchGroupsResponseType, FetchPatternsResponseType, GroupResponseType, ParamResponseType, PatternResponseType } from "./apis";

export const mapGroupResponseTypeToGroupType = (group: GroupResponseType): GroupType => {
    const params: ParamType[] = group.params.map((param: ParamResponseType, index: number) => ({
        id: param.id,
        name: param.name,
        value: param.value || 0, // Default value, replace with actual if available
        type: param.type,
        maxValue: param.maxValue,
    }));
    return {
        id: group.id,
        name: group.name || `Group ${group.id + 1}`,
        brightnessParam: group.brightnessParam || 0,
        speedParam: group.speedParam || 0,
        params,
    };
}

export const mapGroupsResponseTypeToGroupTypes = (fetchedGroupsResponse: FetchGroupsResponseType): GroupType[] => {
    const fetchedGroups: GroupType[] = fetchedGroupsResponse.groups.map((fetchedGroup: GroupResponseType) => {
        const params: ParamType[] = fetchedGroup.params.map((fetchedParam: ParamResponseType) => ({
            id: fetchedParam.id,
            name: fetchedParam.name,
            value: fetchedParam.value || 0, // Default value, replace with actual if available
            type: fetchedParam.type, 
            maxValue: fetchedParam.maxValue,
        }));
        return {
            id: fetchedGroup.id,
            name: fetchedGroup.name || `Group ${fetchedGroup.id + 1}`,
            brightnessParam: fetchedGroup.brightnessParam || 0,
            speedParam: fetchedGroup.speedParam || 0,
            params,
        };
    })
    return fetchedGroups;
}

export const mapPatternsResponseTypeToPatternState = (fetchedPatternsResponse: FetchPatternsResponseType): PatternType[] => {
    console.log('Mapping patterns response:', fetchedPatternsResponse);

    const fetchedPatterns: PatternType[] = fetchedPatternsResponse.patterns.map((pattern: any) => ({
        id: pattern.id,
        name: pattern.name || `Pattern ${pattern.id + 1}`,
    }));
    return fetchedPatterns;
}