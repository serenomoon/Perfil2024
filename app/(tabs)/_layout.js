import { Tabs } from "expo-router";

import { AboutIcon, HomeIcon, WorkIcon } from "../../components/Icons";
import { ActivityIndicator, Dimensions, View } from "react-native";
import { useEffect, useState } from "react";

export default function TabsLayout() {
  // let widthFull = Dimensions.get("window").width;
  const [height, setHeight] = useState(null);

  useEffect(() => {
    let heightFull = Dimensions.get("window").height;
    setHeight(heightFull);
  }, []);

  return (
    <>
      {!height ? (
        <ActivityIndicator size="large" color="#f8615a" />
      ) : (
        <View style={{ height: height - 63, display: "flex" }}>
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
