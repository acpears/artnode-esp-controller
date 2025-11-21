import { useState } from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { PatternType } from "../Types";

interface FooterProps {
    patterns: PatternType[];
    onPatternPress: (patternId: number) => void;
}

function Footer({ patterns, onPatternPress }: FooterProps) {

    return <View style={styles.footerContainer}>
        <Text>PATTERNS</Text>
        <View style={styles.patternsContainer}>
            {patterns.map((pattern, index) => (
                <TouchableOpacity
                    key={`pattern-${index}`}
                    style={styles.patternButton}
                    onPress={() => onPatternPress(pattern.id)}>
                    <Text style={{ color: '#e0e0e0ff' }}>{pattern.name}</Text>
                </TouchableOpacity>
            ))}
        </View>
    </View>;
}

export default Footer;

const styles = StyleSheet.create({
    footerContainer: {
        flex: 1,
        padding: 10,
        flexDirection: 'row',
        flexWrap: 'wrap',
        backgroundColor: '#ce9855ff',
    },
    patternsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',

    },
    patternButton: {
        padding: 10,
        margin: 5,
        backgroundColor: '#447D9B',
        borderRadius: 5,
    },
});