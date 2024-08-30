import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Dimensions,
  Animated,
  Easing,
  FlatList,
} from "react-native";
import { Screen } from "./Screen";

import * as Font from "expo-font";
import mern from "./img/mern.png";
import reactjs from "./img/reactlogo.png";
import django from "./img/djangologo.png";
import stars from "./img/stars.png";
import worksback from "./img/worksback.jpg";
import ofcorse from "./img/ofcorse.png";
import wind from "./img/workviewback.png";
import bigcloud from "./img/bigcloud.png";
import { Card } from "./Card";
import { startTransition, useEffect, useRef, useState } from "react";
import { Defs, LinearGradient, Rect, Stop, Svg } from "react-native-svg";
import profileApi from "../api/profileApi";
import { AnimatedJobCard } from "./JobCards";

const fetchFonts = () => {
  return Font.loadAsync({
    Sacramento: require("./fonts/Sacramento.ttf"),
    MerriweatherItalic: require("./fonts/Merriweather-Italic.ttf"),
  });
};

export function JobsMain() {
  const [fontLoaded, setFontLoaded] = useState(false);
  const [apiLoaded, setApiLoaded] = useState("");

  useEffect(() => {
    async function loadFonts() {
      await fetchFonts();
      setFontLoaded(true);
    }
    loadFonts();
  }, []);

  const FROM_COLOR = "#07061c";
  const TO_COLOR = "#5babf2";
  const FROM_COLOR2 = "#f8615a";
  const TO_COLOR2 = "#FFFFFF";

  let widthFull = Dimensions.get("window").width;

  // ANIMACION NUBE
  const translateX = useRef(new Animated.Value(0)).current; // Inicia en la posición original
  const imageWidth = widthFull;

  useEffect(() => {
    startTransition(() => {
      const animate = () => {
        translateX.setValue(0); // Inicia en la posición original
        Animated.timing(translateX, {
          toValue: -imageWidth, // Mueve las nubes hacia la izquierda
          duration: 25000,
          useNativeDriver: true,
          easing: Easing.linear,
        }).start(() => animate()); // Reinicia el ciclo
      };

      animate();
    });
  }, [translateX]);
  // ANIMACION NUBE

  const startLoadingWorks = async () => {
    try {
      const { data } = await profileApi.get("/works");
      const works = data.works;
      setApiLoaded(works);
    } catch (error) {
      console.log("Error cargando works");
      console.log(error);
    }
  };

  useEffect(() => {
    startTransition(() => {
      startLoadingWorks();
    });
  }, []);

  return (
    <Screen>
      {!fontLoaded && apiLoaded === "" ? (
        <ActivityIndicator size="large" />
      ) : (
        <ScrollView style={{ backgroundColor: "#07061c" }}>
          <View className="justify-center items-center">
            <View className="border-salmon border-b-4">
              <Image
                source={worksback}
                className="justify-center items-center "
                style={{
                  width: widthFull,
                  height: (widthFull / 1000) * 541,
                  resizeMode: "contain",
                }}
              />
            </View>
            <Text
              className="-mt-7 pt-5 pr-4 pl-4 text-4xl text-salmon bg-white rounded-xl border-salmon border-2"
              style={{
                fontFamily: "Sacramento",
                textShadowColor: "#f8615a",
                textShadowOffset: { width: 1, height: 1 },
                textShadowRadius: 1,
              }}
            >
              Mis Trabajos!
            </Text>
            <View className="justify-around item-center flex-row space-x-1 -mt-2">
              <View className="bg-salmon h-0.5 w-10 mt-0.5 mb-0.5"></View>
              <View className="bg-salmon h-1 w-1 rounded-xl"></View>
              <View className="bg-salmon h-0.5 w-10 mt-0.5 mb-0.5"></View>
            </View>
            <Text className="bg-white pb-2 pr-2 pl-2 pt-1 text-center rounded-b-xl border-b-2 border-l-2 border-r-2 border-salmon">
              Experiencia con Codigo
            </Text>

            <View className="relative">
              <Svg
                height="100%"
                width="100%"
                style={StyleSheet.absoluteFillObject}
              >
                <Defs>
                  <LinearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <Stop offset="0" stopColor={FROM_COLOR} />
                    <Stop offset="1" stopColor={TO_COLOR} />
                  </LinearGradient>
                </Defs>
                <Rect width="100%" height="100%" fill="url(#grad)" />
              </Svg>

              <Image
                className="absolute top-0 right-0 left-0 opacity-70"
                source={stars}
                style={{ width: widthFull, height: 300 }}
              />

              <View className="justify-center items-center pt-6 pl-2 pr-2">
                <Text
                  className="text-mostaza text-xl tracking-wider"
                  style={{ fontFamily: "MerriweatherItalic" }}
                >
                  ¿ Que se hacer ?
                </Text>

                <Text className="text-white pt-3 pb-3 text-justify">
                  Empecé con la programación a principios de 2019, anteriormente
                  ya me dedicaba al diseño gráfico. Mi primer lenguaje de
                  programación estudiado fue Python, luego de ir de curso en
                  curso me tope con ReactJs y ahí nació mi amor al frontend.
                </Text>
              </View>

              <View className="pl-2 pr-2">
                <Card
                  border="rgba(0,0,0,0.1)"
                  img={reactjs}
                  title={"React Js"}
                  description={
                    "ReactJs me parece maravilloso, la oportunidad de hacer una aplicación por trozos, reutilizarlos y modificarlos individualmente, me resulta muy satisfactorio a la hora de trabajar...y no empecemos a hablar de React Native."
                  }
                />
                <Card
                  border="rgba(0,0,0,0.1)"
                  img={mern}
                  title={"MERN"}
                  description={
                    "MERN - He trabajado con este stack en varios proyectos y la simbiosis que poseen se siente súper cómoda y sencilla de entender."
                  }
                />
                <Card
                  border="rgba(0,0,0,0.1)"
                  img={django}
                  title={"Django"}
                  description={
                    "Python-Django fue mi framework más usado a la hora de precisar una DB, aunque ahora ya fue suplantado por Node.js en mis nuevos proyectos, saberlo utilizar nunca está de más."
                  }
                />
              </View>

              <View
                className="relative justify-end"
                style={{ width: widthFull, height: (widthFull / 2441) * 1105 }}
              >
                <Animated.View
                  className="absolute top-0 justify-center"
                  style={{
                    flexDirection: "row",
                    transform: [{ translateX }],
                  }}
                >
                  <Image
                    source={bigcloud}
                    style={{
                      width: widthFull,
                      height: (widthFull / 5376) * 2084,
                      resizeMode: "contain",
                    }}
                  />
                  <Image
                    source={bigcloud}
                    style={{
                      width: widthFull,
                      height: (widthFull / 5376) * 2084,
                      resizeMode: "contain",
                    }}
                  />
                  <Image
                    source={bigcloud}
                    style={{
                      width: widthFull,
                      height: (widthFull / 5376) * 2084,
                      resizeMode: "contain",
                    }}
                  />
                </Animated.View>
                <Image
                  source={wind}
                  className="justify-center"
                  style={{
                    width: widthFull,
                    height: (widthFull / 2441) * 1105,
                    resizeMode: "contain",
                  }}
                />
              </View>
            </View>

            <View className="bg-salmon p-2" style={{ width: widthFull }}>
              <Text
                className="text-mostaza text-center text-2xl mt-2"
                style={{
                  fontFamily: "MerriweatherItalic",
                  textShadowColor: "#ec4b43",
                  textShadowOffset: { width: 1, height: 1 },
                  textShadowRadius: 1,
                }}
              >
                Mis Trabajos
              </Text>
              <Text className="text-white p-2">
                Mirá algo de mi trabajo, también podés enviarme un mensaje, o
                algo... como dinero.
              </Text>
              {apiLoaded.length === 0 ? (
                <ActivityIndicator color={"#fff"} size={"large"} />
              ) : (
                <FlatList
                  data={apiLoaded}
                  keyExtractor={(work) => work.id}
                  renderItem={({ item, index }) => (
                    <AnimatedJobCard work={item} index={index} />
                  )}
                />
              )}
            </View>

            <View
              className=" relativep-2 flex-row bg-white justify-center items-center pt-4"
              style={{ width: widthFull }}
            >
              <Svg
                height="100%"
                width="100%"
                style={StyleSheet.absoluteFillObject}
              >
                <Defs>
                  <LinearGradient id="grad2" x1="0%" y1="0%" x2="0%" y2="100%">
                    <Stop offset="0" stopColor={FROM_COLOR2} />
                    <Stop offset="1" stopColor={TO_COLOR2} />
                  </LinearGradient>
                </Defs>
                <Rect width="100%" height="100%" fill="url(#grad2)" />
              </Svg>

              <Text className="ml-1 bg-white basis-1/5 text-center border border-salmon rounded-xl p-1 items-center text-xs">
                ¿Realmente hiciste todo esto por vos mismo?
              </Text>
              <Image
                source={ofcorse}
                style={{
                  width: 150,
                  height: 150,
                  resizeMode: "contain",
                  flexBasis: "40%",
                }}
              />
              <Text className=" bg-white basis-1/3 text-center border border-salmon rounded-xl p-1 text-xs">
                Por supuesto, no soy sólo un gato que se lame la entrepierna...
                ¿StackOverflow cuenta como ayuda?
              </Text>
            </View>
          </View>
        </ScrollView>
      )}
    </Screen>
  );
}
