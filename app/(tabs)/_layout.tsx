import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,                  // no extra header from Tabs
        tabBarStyle: { display: 'none' },    // ❌ hide bottom white bar
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ href: null }}            // no visible tab link needed
      />
      <Tabs.Screen
        name="explore"
        options={{ href: null }}
      />
    </Tabs>
  );
}
