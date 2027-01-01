import { Ionicons } from '@expo/vector-icons';
import { Tabs } from "expo-router";
import { colors } from "../../constants/theme";

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.accent,
                tabBarInactiveTintColor: colors.text.muted,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home" color={color} size={size} />
                    )
                }}
            />

            <Tabs.Screen
                name='collections'
                options={{
                    title: 'Collections',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="folder" color={color} size={size} />
                    )
                }}
            />
            <Tabs.Screen
                name='calendar'
                options={{
                    title: 'Calendar',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="calendar" color={color} size={size} />
                    )
                }}
            />
            <Tabs.Screen
                name="allLooks"
                options={{
                    title: 'All Looks',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="images-outline" color={color} size={size} />
                    )
                }}
            />
        </Tabs>
    )
}