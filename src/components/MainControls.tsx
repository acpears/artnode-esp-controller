import Slider from "@react-native-community/slider";
import React, { useState } from "react";
import { View, Text, StyleSheet, useColorScheme } from "react-native";

interface MainControlsProps {
    groupId: number;
    brightnessParam: number;
    speedParam: number;
    updateMainControls: (brightnessParam: number, speedParam: number) => void;
    onSlidingComplete: (id: number) => void;
}

function MainControls({ groupId, brightnessParam, speedParam, updateMainControls, onSlidingComplete }: MainControlsProps) {

    const renderContent = () => {
        return (
            <View style={styles.slidersContainer}>
                <View>
                    <Text style={[
                        styles.sliderText,
                        { color: '#e7e4e4ff' }
                    ]}>
                        Group Brightness: {brightnessParam.toFixed(0)}%
                    </Text>
                    <Slider
                        style={styles.slider}
                        minimumValue={0}
                        maximumValue={100}
                        value={brightnessParam}
                        onValueChange={(v) => {
                            // Update local state while sliding
                            updateMainControls(v, speedParam);
                        }}
                        onSlidingComplete={(v) => {
                            updateMainControls(v, speedParam);
                            onSlidingComplete(groupId);
                        }}
                        minimumTrackTintColor="#D7D7D7"
                        maximumTrackTintColor="#273F4F"
                        thumbTintColor="#FE7743"
                    />
                </View>
                <View>
                    <Text style={[
                        styles.sliderText,
                        { color: '#e7e4e4ff' }
                    ]}>
                        Group Speed: {speedParam.toFixed(0)}%
                    </Text>
                    <Slider
                        style={styles.slider}
                        minimumValue={0}
                        maximumValue={100}
                        value={speedParam}
                        onValueChange={(v) => {
                            // Update local state while sliding
                            updateMainControls(brightnessParam, v);
                        }}
                        onSlidingComplete={(v) => {
                            updateMainControls(brightnessParam, v);
                            onSlidingComplete(groupId);
                        }}
                        minimumTrackTintColor="#D7D7D7"
                        maximumTrackTintColor="#273F4F"
                        thumbTintColor="#FE7743"
                    />
                </View>
            </View>
        );
    }

    return <View>
        {renderContent()}
    </View>;
}


const styles = StyleSheet.create({
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    slidersContainer: {
        padding: 10,
        backgroundColor: '#447D9B',
    },
    sliderText: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 10,
    },
    slider: {
        width: '100%',
        height: 20,
        marginBottom: 10,
    },
});

export default MainControls;