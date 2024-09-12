import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  ImageBackground,
  Animated,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { Screen } from "./Screen";
import * as Font from "expo-font";
import tarde from "./img/tarde.jpg";
import noche from "./img/noche.jpg";
import dia from "./img/dia.jpg";
import favicon from "./img/favicon.png";
import Head from "expo-router/head";

const fetchFonts = () => {
  return Font.loadAsync({
    Sacramento: require("./fonts/Sacramento.ttf"),
    MerriweatherItalic: require("./fonts/Merriweather-Italic.ttf"),
  });
};

export function Main() {
  const [fontLoaded, setFontLoaded] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      await fetchFonts();
      setFontLoaded(true);
    }
    loadFonts();
  }, []);

  const fadeAniDia = useRef(new Animated.Value(1)).current;
  const fadeAniTarde = useRef(new Animated.Value(0)).current;
  const fadeAniNoche = useRef(new Animated.Value(0)).current;

  const duration = 4000; // Duración de la animación de cada imagen (en milisegundos)
  const visibleDuration = 4000; // Tiempo que cada imagen se mantiene visible antes de desvanecerse

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        // Día se desvanece y Tarde aparece
        Animated.parallel([
          Animated.timing(fadeAniDia, {
            toValue: 0,
            duration: duration,
            useNativeDriver: true,
          }),
          Animated.timing(fadeAniTarde, {
            toValue: 1,
            duration: duration,
            useNativeDriver: true,
          }),
        ]),
        Animated.delay(visibleDuration),

        // Tarde se desvanece y Noche aparece
        Animated.parallel([
          Animated.timing(fadeAniTarde, {
            toValue: 0,
            duration: duration,
            useNativeDriver: true,
          }),
          Animated.timing(fadeAniNoche, {
            toValue: 1,
            duration: duration,
            useNativeDriver: true,
          }),
        ]),
        Animated.delay(visibleDuration),

        // Noche se desvanece y Día aparece
        Animated.parallel([
          Animated.timing(fadeAniNoche, {
            toValue: 0,
            duration: duration,
            useNativeDriver: true,
          }),
          Animated.timing(fadeAniDia, {
            toValue: 1,
            duration: duration,
            useNativeDriver: true,
          }),
        ]),
        Animated.delay(visibleDuration),
      ]),
    ).start();
  }, [fadeAniDia, fadeAniTarde, fadeAniNoche]);

  let AnimatedImage = Animated.createAnimatedComponent(ImageBackground);

  let widthFull = Dimensions.get("window").width;
  let heightFull = Dimensions.get("window").height;

  return (
    <Screen>
      <Head>
        <title>Saulo Fernandez - Perfil</title>
        <meta charset="UTF-8" />
        <meta name="description" content="Perfil de Saulo Fernández" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="twitter:title" content="Perfil de Saulo Fernández" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://metatags.io/" />
        <meta property="twitter:title" content="Perfil de Saulo Fernández" />
        <meta
          property="twitter:description"
          content="Perfil de Saulo Fernández"
        />
        <meta
          property="twitter:image"
          content="https://perfil2024-alpha.vercel.app/assets/components/img/saulo.0cb53ff8dd0add046d643e922b9d5357.png"
        />

        <meta
          property="og:image"
          content="https://perfil2024-alpha.vercel.app/assets/components/img/saulo.0cb53ff8dd0add046d643e922b9d5357.png"
        />
        <meta property="og:title" content="Perfil de Saulo Fernández" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1554310273693838"
          crossOrigin="anonymous"
        ></script>
      </Head>
      {!fontLoaded ? (
        <ActivityIndicator size="large" color="#f8615a" />
      ) : (
        <>
          <Image
            className="flex-1 justify-center items-center absolute top-0 bottom-0 right-0 left-0"
            resizeMode="cover"
            source={dia}
            alt="dia"
            style={{
              width: widthFull,
              height: heightFull,
            }}
          />
          <AnimatedImage
            id="dia"
            className="flex-1 justify-center items-center absolute top-0 bottom-0 right-0 left-0"
            resizeMode="cover"
            source={dia}
            alt="dia"
            style={{
              opacity: fadeAniDia,
              width: widthFull,
              height: heightFull,
            }}
          />
          <AnimatedImage
            id="tarde"
            className="flex-1 justify-center items-center absolute top-0 bottom-0 right-0 left-0"
            resizeMode="cover"
            source={tarde}
            alt="tarde"
            style={{
              opacity: fadeAniTarde,
              width: widthFull,
              height: heightFull,
            }}
          />
          <AnimatedImage
            id="noche"
            className="flex-1 justify-center items-center absolute top-0 bottom-0 right-0 left-0"
            resizeMode="cover"
            source={noche}
            alt="noche"
            style={{
              opacity: fadeAniNoche,
              width: widthFull,
              height: heightFull,
            }}
          />

          <View className="absolute top-0 bottom-0 left-0 right-0 items-center text-center justify-center">
            <Image
              source={favicon}
              style={{ width: 150, height: 150, resizeMode: "contain" }}
            />
            <Text
              className="pt-5 text-5xl text-salmon"
              style={{
                fontFamily: "Sacramento",
                textShadowColor: "#ec4b43",
                textShadowOffset: { width: 1, height: 1 },
                textShadowRadius: 1,
              }}
            >
              Hola, soy Saulo!
            </Text>
            <Text
              className="text-white text-xl"
              style={{
                fontFamily: "MerriweatherItalic",
                textShadowColor: "black",
                textShadowOffset: { width: 1, height: 1 },
                textShadowRadius: 1,
              }}
            >
              Soy Desarrollador Web
            </Text>
          </View>
        </>
      )}
    </Screen>
  );
}
