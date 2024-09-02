import { Tabs } from "expo-router";

import { AboutIcon, HomeIcon, WorkIcon } from "../../components/Icons";
import { useWindowDimensions } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "#f8615a" },
        tabBarActiveTintColor: "#ffd868",
        tabBarInactiveTintColor: "white",
        tabBarLabelPosition: "beside-icon",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <HomeIcon color={color} />,
        }}
      />

      <Tabs.Screen
        name="about"
        options={{
          title: "About",
          tabBarIcon: ({ color }) => <AboutIcon color={color} />,
        }}
      />

      <Tabs.Screen
        name="jobs"
        options={{
          title: "Jobs",
          tabBarIcon: ({ color }) => <WorkIcon color={color} />,
        }}
      />
    </Tabs>
  );
}
