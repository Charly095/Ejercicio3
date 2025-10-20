import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
           tabBarLabelStyle: {
     //  color: "#0e0d0dff", // 
      
    },
      }}>
    
   
      <Tabs.Screen
  name="ranking"
  options={{
          title: 'ranking',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }} />

<Tabs.Screen
  name="addRanking"
   options={{
          title: 'addranking',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
/>

<Tabs.Screen
  name="test2"
   options={{
          title: 'addranking',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
/>

<Tabs.Screen
  name="test3"
   options={{
          title: 'addranking',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
/>

    </Tabs>

    
  );
}
