import { Tabs } from "expo-router";
import { AboutIcon, HomeIcon, WorkIcon } from "../../components/Icons";
import { useWindowDimensions, View } from "react-native";
import { ActivityIndicator } from "react-native-web";

export default function TabsLayout() {
  const { height } = useWindowDimensions();
  return (
    <>
      {height <= 0 ? (
        <ActivityIndicator size="large" color="#f8615a" />
      ) : (
        <View id="bestview" style={{ height: height - 63, display: "flex" }}>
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
      )}
    </>
  );
}
