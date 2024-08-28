import { ActivityIndicator, Image, Pressable, Text, View } from "react-native";
import { useLocalSearchParams, Link } from "expo-router";
import { Screen } from "../components/Screen";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import profileApi from "../api/profileApi";

export default function Detail() {
  const { workslug } = useLocalSearchParams();
  const [workInfo, setWorkInfo] = useState(null);
  const [imgState, setImgState] = useState(null);
  const [isPressed, setPressed] = useState(false);

  const startLoadingWorks = async () => {
    try {
      const { data } = await profileApi.get("/works");
      const works = data.works;
      Object.values(works).map((dat) => {
        if (dat.titleesp === workslug) {
          setWorkInfo(dat);
          Image.getSize(dat.uploadimg, (width, height) => {
            const ratio = height / width;
            setImgState(250 * ratio);
          });
        }
      });
    } catch (error) {
      console.log("Error cargando works");
      console.log(error);
    }
  };

  useEffect(() => {
    startLoadingWorks();
  }, []);

  return (
    <Screen>
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: "#f8615a" },
          headerTintColor: "white",
          headerLeft: () => {},
          headerTitle: workslug,
          headerRight: () => {},
        }}
      />
      <View>
        {workInfo === null ? (
          <ActivityIndicator color={"#fff"} size={"large"} />
        ) : (
          <View className="justify-center items-center p-2 bg-salmon ml-4 mr-4 border-white border-2 rounded-tr-xl rounded-bl-xl">
            <Text
              className="p-4 text-3xl text-white"
              style={{
                textShadowColor: "rojito",
                textShadowOffset: { width: 2, height: 2 },
                textShadowRadius: 1,
              }}
            >
              {workInfo.titleesp}
            </Text>
            <View className="border-white border-r-2 overflow-hidden border-l-2 rounded-tr-xl rounded-bl-xl">
              {workInfo.uploadimg === null ? (
                <ActivityIndicator color={"#fff"} size={"large"} />
              ) : (
                <Image
                  source={{ uri: workInfo.uploadimg }}
                  className="justify-center items-center"
                  style={{
                    width: 250,
                    height: imgState,
                    resizeMode: "contain",
                  }}
                />
              )}
            </View>

            <Text className="text-white text-justify p-3">
              {workInfo.messageesp}
            </Text>

            <View className="flex-row gap-x-2 mt-3 mb-4 justify-center items-center text-center">
              <Link asChild href={workInfo.gitlink}>
                <Pressable
                  onPressIn={() => setPressed(true)}
                  onPressOut={() => setPressed(false)}
                  className={
                    isPressed
                      ? "bg-white p-3 text-rojito rounded-lg border-2 border-rojito"
                      : "bg-rojito p-3 rounded-lg border-2 border-white"
                  }
                >
                  <Text
                    className={
                      isPressed
                        ? "text-rojito text-center whitespace-nowrap"
                        : "text-white text-center whitespace-nowrap"
                    }
                  >
                    Ir a ver
                  </Text>
                </Pressable>
              </Link>
            </View>
          </View>
        )}
      </View>
    </Screen>
  );
}
