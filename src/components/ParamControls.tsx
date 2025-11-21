import Slider from "@react-native-community/slider";
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { ParamType } from "../Types";

interface ParamControlsProps {
    groupId: number;
    params: ParamType[];
    updateParam: (paramId: number, value: number) => void;
    onSlidingComplete: (id: number) => void;
}


function ParamControls({ groupId, params, updateParam, onSlidingComplete }: ParamControlsProps) {
    const numberOfParams = 10; // Replace with actual number of parameters

    const updateSliderValue = (index: number, value: number) => {
        updateParam(index, value);
        onSlidingComplete(groupId);
    }

    return <View>
        <ScrollView vertical showsHorizontalScrollIndicator={false} style={styles.slidersContainer}>
            {params.map((param, index) => (
                <View key={`slider-${index}`}>
                    <Text style={[
                        styles.sliderText,
                        { color: '#e7e4e4ff' }
                    ]}>
                        {param.name}: {param.value.toFixed(0)}%
                    </Text>
                    <Slider
                        style={styles.slider}
                        minimumValue={0}
                        maximumValue={100}
                        value={param.value}
                        onValueChange={(v) => {
                            // Update local state while sliding
                            updateParam(index, v);
                        }}
                        onSlidingComplete={(v) => updateSliderValue(index, v)}
                        minimumTrackTintColor="#D7D7D7"
                        maximumTrackTintColor="#273F4F"
                        thumbTintColor="#3158c3ff"
                    />
                </View>
            ))}
        </ScrollView>
    </View>
}

export default ParamControls;

const styles = StyleSheet.create({
    slidersContainer: {
        borderTopWidth: 3,
        borderTopColor: '#000000ff',
        height: 400,
        backgroundColor: '#447D9B',
        padding: 10,
        flexDirection: 'column',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    sliderText: {
        marginBottom: 5,
    },
    slider: {
        width: '100%',
        height: 20
    },
});