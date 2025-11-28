/**
 * React Native App with 10x10 Button Grid
 * Each button sends an HTTP request when pressed
 *
 * @format
 */

import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
  Animated,
  Dimensions,
  Alert,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Group from './src/components/Group';
import { GroupType, ParamTypeEnum, ParamType, PatternType } from './src/Types';
import { fetchGroupsApi, fetchPatternsApi } from './src/utils/apis';
import { mapGroupsResponseTypeToGroupTypes, mapPatternsResponseTypeToPatternState } from './src/utils/mappers';

const { width } = Dimensions.get('window');

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

    // Default parrams
  const defaultParams: ParamType[] = [
    { id: 0, name: 'Brightness', value: 0, type: ParamTypeEnum.PERCENTAGE, maxValue: 100 },
    { id: 1, name: 'Speed', value: 0, type: ParamTypeEnum.PERCENTAGE, maxValue: 100 },
    { id: 2, name: 'Hue', value: 0, type: ParamTypeEnum.DEGREES, maxValue: 360 },
    { id: 3, name: 'Saturation', value: 0, type: ParamTypeEnum.PERCENTAGE, maxValue: 100 },
    { id: 4, name: 'Enable Effect', value: 0, type: ParamTypeEnum.BOOLEAN, maxValue: 1 },
    { id: 5, name: 'Step Level', value: 0, type: ParamTypeEnum.STEPS, maxValue: 10 }
  ];

  // Default groups
  const defaultGroups: GroupType[] = [
    { id: 0, name: 'Group 1', brightnessParam: 0, speedParam: 0, params: defaultParams },
  ];

  // Default patterns options
  const defaultPatterns: PatternType[] = [{ id: 0, name: 'Pattern 1' }];

  // State management
  const [activeTab, setActiveTab] = useState<number>(0);
  const [groups, setGroups] = useState<GroupType[]>(defaultGroups);
  const [patterns, setPatterns] = useState<PatternType[]>(defaultPatterns);

  // Error state management
  const [error, setError] = useState<string | null>(null);
  const [alertAnimation] = useState(new Animated.Value(0));

  // Make default api calls when app loads
  useEffect(() => {
    fetchGroupsAndUpdateState();
    fetchPatternsAndUpdateState();
  }, [])

  const fetchGroupsAndUpdateState = async () => {
    try {
      const fetchedGroups = await fetchGroupsApi();
      const mappedGroups = mapGroupsResponseTypeToGroupTypes(fetchedGroups);
      setGroups(mappedGroups);
      setError(null); // Clear any previous errors on success
    } catch (err) {
      console.error('Error fetching group configs:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  }

  const fetchPatternsAndUpdateState = async () => {
    try {
      const response = await fetchPatternsApi();
      const mappedPatterns = mapPatternsResponseTypeToPatternState(response);
      setPatterns(mappedPatterns);
      setError(null); // Clear any previous errors on success
    } catch (err) {
      console.error('Error fetching patterns:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  }

  const handleRefresh = () => {
    fetchGroupsAndUpdateState();
    fetchPatternsAndUpdateState();
  }

  return (
    <View style={[
      styles.container,
      {
        paddingTop: safeAreaInsets.top,
        paddingBottom: safeAreaInsets.bottom,
      }
    ]}>
      <View style={styles.header}>
        <Text style={
          styles.title
        }>
          ESP32 - Pixlite Controller
        </Text>
        <TouchableOpacity
          style={styles.refreshButton}
          onPress={handleRefresh}>
          <Text style={{ color: '#efefefff' }}>Refresh</Text>
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabScrollContent}
        >
          {groups.map((group) => (
            <TouchableOpacity
              key={group.id}
              style={styles.tab}
              onPress={() => setActiveTab(group.id)}
            >
              <Text style={[
                styles.tabText,
                {
                  color: activeTab === group.id
                    ? '#fff'
                    : '#e7e4e4ff'
                }
              ]}>
                {group.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Tab Content */}
      <View style={styles.content}>
        <Group group={groups[activeTab]} patterns={patterns} setGroups={setGroups} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flex: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#FE7743'
  },
  refreshButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    backgroundColor: '#447D9B',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#D7D7D7'
  },
  tabContainer: {
    paddingVertical: 10,
    backgroundColor: '#273F4F',
  },
  tabScrollContent: {
    paddingHorizontal: 10,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginHorizontal: 10,
    borderRadius: 6,
    minWidth: 80,
    alignItems: 'center',
    backgroundColor: '#447D9B',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '800',
  },
  content: {
    flex: 1,
    paddingHorizontal: 0,
  },
  alertBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  alertContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  alertText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    marginRight: 12,
  },
  alertCloseButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertCloseText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default App;
