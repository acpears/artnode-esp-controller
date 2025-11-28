import React from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import MainControls from "./MainControls";
import ParamControls from "./ParamControls";
import { GroupType, PatternType } from "../Types";
import { updateGroupApi, updatePatternApi } from "../utils/apis";
import Footer from "./Footer";
import { mapGroupResponseTypeToGroupType } from "../utils/mappers";

interface GroupProps {
    group: GroupType;
    patterns: PatternType[];
    setGroups: React.Dispatch<React.SetStateAction<GroupType[]>>;
}



function Group({ group, patterns, setGroups }: GroupProps) {
    const updateMainControls = (brightnessParam: number, speedParam: number) => {
        setGroups(prevGroups =>
            prevGroups.map(g =>
                g.id === group.id ? { ...g, brightnessParam, speedParam } : g
            )
        );
    }

    const updateParam = (paramId: number, value: number) => {
        const updatedParams = group.params.map(param =>
            param.id === paramId ? { ...param, value } : param
        );
        setGroups(prevGroups =>
            prevGroups.map(g =>
                g.id === group.id ? { ...g, params: updatedParams } : g
            )
        );
    }

    const handleSlidingComplete = async (id: number) => {
        try {
            // Call the API to update the group on the server
            await updateGroupApi(id, group);
        } catch (error) {
            // Show error message
            const errorMessage = error instanceof Error ? error.message : 'Failed to update group';
            Alert.alert('API Error', errorMessage);
        }
    }

    const handlePatternSelect = async (patternId: number) => {
        try {
            // Handle pattern selection logic here
            const groupResponse = await updatePatternApi(group.id, patternId);
            const updatedGroup = mapGroupResponseTypeToGroupType(groupResponse);
            setGroups(prevGroups =>
                prevGroups.map(g =>
                    g.id === updatedGroup.id ? updatedGroup : g
                )
            ); 
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to select pattern';
            Alert.alert('API Error', errorMessage);
        }
    }

    return <View style={styles.groupContainer}>
        <MainControls groupId={group.id} brightnessParam={group.brightnessParam} speedParam={group.speedParam} updateMainControls={updateMainControls} onSlidingComplete={handleSlidingComplete} />
        <ParamControls groupId={group.id} params={group.params} updateParam={updateParam} onSlidingComplete={handleSlidingComplete} />
        <Footer patterns={patterns} onPatternPress={handlePatternSelect} />
    </View>;
}

export default Group;

const styles = StyleSheet.create({
    groupContainer: {
        flex: 1,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 5
    },
});