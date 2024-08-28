import {
  View,
  Text,
  Image,
  ActivityIndicator,
  Pressable,
  Button,
  Linking,
} from "react-native";
import { Screen } from "./Screen";
import * as Font from "expo-font";

import contactback from "./img/contactback.jpg";
import { useEffect, useState } from "react";
import { GitHubIcon, InstagramIcon, LinkedInIcon, MailIcon } from "./Icons";
import { Link } from "expo-router";

const fetchFonts = () => {
  return Font.loadAsync({
    Sacramento: require("./fonts/Sacramento.ttf"),
    MerriweatherItalic: require("./fonts/Merriweather-Italic.ttf"),
  });
};

export function ContactMain() {
  const [fontLoaded, setFontLoaded] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      await fetchFonts();
      setFontLoaded(true);
    }
    loadFonts();
  }, []);
  return (
    <Screen>
      {!fontLoaded ? (
        <ActivityIndicator size="large" />
      ) : (
        <View className="justify-center items-center p-2 bg-salmon ml-4 mr-4 border-white border-2 rounded-tr-xl rounded-bl-xl">
          <Text
            className="pt-7 text-5xl text-white pr-4 pl-4 rounded-tr-xl rounded-bl-xl"
            style={{
              fontFamily: "Sacramento",
              textShadowColor: "rojito",
              textShadowOffset: { width: 2, height: 2 },
              textShadowRadius: 1,
            }}
          >
            Contacto!
          </Text>
          <View className="border-white border-r-2 overflow-hidden border-l-2 rounded-tr-xl rounded-bl-xl">
            <Image
              source={contactback}
              className="justify-center items-center"
              style={{ width: 250, height: 250, resizeMode: "contain" }}
            />
          </View>

          <View className="flex-row gap-x-2 mt-3 mb-4 justify-center items-center text-center">
            <Link asChild href="https://www.linkedin.com/in/saulofernandez/">
              <Pressable className="w-14">
                <LinkedInIcon
                  className="text-5xl"
                  style={{
                    textShadowColor: "rojito",
                    textShadowOffset: { width: 2, height: 2 },
                    textShadowRadius: 1,
                  }}
                />
              </Pressable>
            </Link>

            <Link asChild href="https://github.com/serenomoon">
              <Pressable className="w-14">
                <GitHubIcon
                  className="text-5xl"
                  style={{
                    textShadowColor: "rojito",
                    textShadowOffset: { width: 2, height: 2 },
                    textShadowRadius: 1,
                  }}
                />
              </Pressable>
            </Link>

            <Link asChild href="https://www.instagram.com/threetombs/">
              <Pressable className="w-14">
                <InstagramIcon
                  className="text-5xl"
                  style={{
                    textShadowColor: "rojito",
                    textShadowOffset: { width: 2, height: 2 },
                    textShadowRadius: 1,
                  }}
                />
              </Pressable>
            </Link>

            <Pressable
              className="w-14"
              onPress={() =>
                Linking.openURL("mailto:saulofernandezibar@gmail.com")
              }
              title="saulofernandezibar@gmail.com"
            >
              <MailIcon
                className="text-5xl"
                style={{
                  textShadowColor: "rojito",
                  textShadowOffset: { width: 2, height: 2 },
                  textShadowRadius: 1,
                }}
              />
            </Pressable>
          </View>
        </View>
      )}
    </Screen>
  );
}
