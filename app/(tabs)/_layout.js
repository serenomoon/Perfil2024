import { Tabs } from "expo-router";
import { AboutIcon, HomeIcon, WorkIcon } from "../../components/Icons";
import { StyleSheet, useWindowDimensions, View } from "react-native";

export default function TabsLayout() {
  // const { height } = useWindowDimensions();
  return (
    <View id="bestview" style={styles.background}>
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
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    display: "flex",
    height: "calc(100vh - 63px)",
    justifyContent: "center",
    alignItems: "center",
  },
});
