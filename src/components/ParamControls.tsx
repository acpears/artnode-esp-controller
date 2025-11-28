import Slider from "@react-native-community/slider";
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Switch } from "react-native";
import { ParamTypeEnum, ParamType } from "../Types";

interface ParamControlsProps {
    groupId: number;
    params: ParamType[];
    updateParam: (paramId: number, value: number) => void;
    onSlidingComplete: (id: number) => void;
}

const paramStepResolutionMap: Record<string, number> = {
    PERCENTAGE: 0.1,
    DEGREES: 1,
    BOOLEAN: 1,
    STEPS: 1,
};

const paramPostfixMap: Record<string, string> = {
    PERCENTAGE: "%",
    DEGREES: "°",
    BOOLEAN: "",
    STEPS: "",
};

// Hue Visualizer Component
const HueVisualizer = ({ value }: { value: number }) => {
    // Convert value (0-100 or 0-360) to hue (0-360)
    const hue = (value / 100) * 360;

    return (
        <View style={styles.hueVisualizerContainer}>
            {/* Hue spectrum gradient */}
            <View style={styles.hueSpectrum}>
                {Array.from({ length: 36 }, (_, i) => (
                    <View
                        key={i}
                        style={[
                            styles.hueSegment,
                            { backgroundColor: `hsl(${i * 10}, 100%, 50%)` }
                        ]}
                    />
                ))}
            </View>
        </View>
    );
};

// Shows which step is selected in a steps parameter
const StepVisualizer = ({ step, maxSteps }: { step: number; maxSteps: number }) => {
    const stepWidth = 100 / maxSteps;
    return (
        <View style={styles.stepVisualizerContainer}>
            <View style={styles.hueSpectrum}>
                {Array.from({ length: maxSteps }, (_, i) => (
                    <View
                        key={i}
                        style={[
                            styles.hueSegment,
                            {
                                backgroundColor: i < step ? '#3158c3ff' : '#d3d3d3ff',
                                width: `${stepWidth}%`,
                                borderRightWidth: i < maxSteps - 1 ? 1 : 0,
                            }
                        ]}
                    />
                ))}
            </View>
        </View>
    );
}



function ParamControls({ groupId, params, updateParam, onSlidingComplete }: ParamControlsProps) {
    const numberOfParams = 10; // Replace with actual number of parameters

    const updateParamValue = (index: number, value: number) => {
        updateParam(index, value);
        onSlidingComplete(groupId);
    }

    const renderSlider = (param: ParamType, index: number) => {
        return <View>
            {param.type === ParamTypeEnum.DEGREES && (
                <HueVisualizer value={param.value} />
            )}
            {param.type === ParamTypeEnum.STEPS && (
                <StepVisualizer step={param.value} maxSteps={param.maxValue} />
            )}
            <Slider
                value={param.value}
                minimumValue={0}
                maximumValue={param.maxValue}
                step={paramStepResolutionMap[param.type]}
                onValueChange={(v) => {
                    // Update local state while sliding
                    updateParam(index, v);
                }}
                onSlidingComplete={(v) => updateParamValue(index, v)}
                style={styles.slider}
                minimumTrackTintColor="#D7D7D7"
                maximumTrackTintColor="#273F4F"
                thumbTintColor="#3158c3ff"
            />
        </View>
    }

    const renderBooleanSelector = (param: ParamType, index: number) => {
        return <View style={styles.booleanSelectorContainer}>
            <Switch 
                style={styles.booleanSelector}
                value={param.value === 1}
                onValueChange={(v) => updateParamValue(index, v ? 1 : 0)}
                trackColor={{ 
                    false: '#273F4F', 
                    true: '#51c331ff' 
                }}
                thumbColor={param.value === 1 ? '#ffffff' : '#aca3a3ff'}
                ios_backgroundColor="#273F4F"
            />
        </View>
    }

    return <View>
        <ScrollView showsVerticalScrollIndicator={false} style={styles.paramsContainer}>
            {params.map((param, index) => (
                <View key={`slider-${index}`} style={styles.paramContainer}>
                    <Text style={[
                        styles.sliderText,
                        { color: '#e7e4e4ff' }
                    ]}>
                        {param.name}: {param.value.toFixed(0)}{paramPostfixMap[param.type]}
                    </Text>
                    {param.type === ParamTypeEnum.BOOLEAN
                        ? renderBooleanSelector(param, index)
                         : renderSlider(param, index)
                    }
                </View>
            ))}
        </ScrollView>
    </View>
}

export default ParamControls;

const styles = StyleSheet.create({
    paramsContainer: {
        borderTopWidth: 3,
        borderTopColor: '#000000ff',
        height: 400,
        backgroundColor: '#447D9B',
        padding: 5,
        flexDirection: 'column',
    },
    paramContainer: {
        width: '100%',
        borderWidth: 1,
        borderTopColor: '#a19c9cff',
        paddingVertical: 5,
        paddingHorizontal: 10,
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
    booleanSelectorContainer: {
        flexDirection: 'row',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 0,
    },
    booleanSelector: {
    },
    hueVisualizerContainer: {
        height: 10,
        marginBottom: 0,
        borderRadius: 4,
        overflow: 'hidden',
        position: 'relative',
        borderWidth: 1,
        borderColor: '#333',
    },
    stepVisualizerContainer: {
        height: 10,
        marginBottom: 0,
        borderRadius: 4,
        overflow: 'hidden',
        position: 'relative',
        borderWidth: 1,
        borderColor: '#333',
    },
    hueSpectrum: {
        flexDirection: 'row',
        height: '100%',
        width: '100%',
    },
    hueSegment: {
        flex: 1,
        height: '100%',
    },
    hueIndicator: {
        position: 'absolute',
        top: -2,
        width: 4,
        height: 24,
        borderRadius: 2,
        borderWidth: 2,
        borderColor: '#fff',
        marginLeft: -2,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.3,
        shadowRadius: 2,
        elevation: 3,
    },
});