import { GroupType, ParamType, PatternType } from "../Types";
import { FetchGroupsResponseType, FetchPatternsResponseType, GroupResponseType, PatternResponseType } from "./apis";

export const mapGroupResponseTypeToGroupType = (group: GroupResponseType): GroupType => {
    const params: ParamType[] = group.params.map((param: ParamType, index: number) => ({
        id: param.id,
        name: param.name,
        value: param.value || 0, // Default value, replace with actual if available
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
    const fetchedGroups: GroupType[] = fetchedGroupsResponse.groups.map((group: GroupResponseType) => {
        const params: ParamType[] = group.params.map((param: ParamType) => ({
            id: param.id,
            name: param.name,
            value: param.value || 0, // Default value, replace with actual if available
        }));
        return {
            id: group.id,
            name: group.name || `Group ${group.id + 1}`,
            brightnessParam: group.brightnessParam || 0,
            speedParam: group.speedParam || 0,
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