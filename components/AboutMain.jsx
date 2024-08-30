import {
  View,
  Text,
  Image,
  ScrollView,
  ImageBackground,
  Animated,
  Easing,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Screen } from "./Screen";

import watching from "./img/watching.gif";
import programing from "./img/programing.gif";
import read from "./img/read.gif";
import music from "./img/music.gif";
import saulo from "./img/saulo.png";
import sky from "./img/sky.jpg";
import aboutdia from "./img/aboutdia.jpg";
import abouttarde from "./img/abouttarde.jpg";
import kiki from "./img/kiki.webp";

import { Card } from "./Card";
import { startTransition, useEffect, useRef } from "react";
import { Link } from "expo-router";

export function AboutMain() {
  const fadeAniDia = useRef(new Animated.Value(1)).current;
  const fadeAniTarde = useRef(new Animated.Value(0)).current;
  let widthFull = Dimensions.get("window").width;
  const duration = 6000; // Duración de la animación de cada imagen (en milisegundos)
  const visibleDuration = 6000; // Tiempo que cada imagen se mantiene visible antes de desvanecerse

  useEffect(() => {
    startTransition(() => {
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

          // Noche se desvanece y Día aparece
          Animated.parallel([
            Animated.timing(fadeAniTarde, {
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
    });
  }, [fadeAniDia, fadeAniTarde]);

  let AnimatedImage = Animated.createAnimatedComponent(ImageBackground);

  // ANIMACION KIKI

  const translateX = useRef(new Animated.Value(widthFull)).current;
  const scaleX = useRef(new Animated.Value(-1)).current;

  useEffect(() => {
    startTransition(() => {
      const animate = () => {
        Animated.sequence([
          // Movimiento hacia la derecha
          Animated.timing(translateX, {
            toValue: widthFull,
            duration: 4000,
            useNativeDriver: true,
            easing: Easing.linear,
          }),
          // Volteo a la izquierda
          Animated.timing(scaleX, {
            toValue: 1,
            duration: 100, // Pequeño retardo para evitar desincronización
            useNativeDriver: true,
          }),
          // Movimiento hacia la izquierda
          Animated.timing(translateX, {
            toValue: -widthFull,
            duration: 4000,
            useNativeDriver: true,
            easing: Easing.linear,
          }),
          // Volteo a la derecha
          Animated.timing(scaleX, {
            toValue: -1,
            duration: 100, // Pequeño retardo para evitar desincronización
            useNativeDriver: true,
          }),
        ]).start(() => animate());
      };

      animate();
    });
  }, [translateX, scaleX]);

  return (
    <Screen>
      <ScrollView className="bg-white">
        <View className="justify-center items-center relative p-5">
          <AnimatedImage
            source={abouttarde}
            className="p-5 absolute top-0 left-0 right-0"
            style={{ resizeMode: "contain", height: 200, width: widthFull }}
          />
          <AnimatedImage
            source={aboutdia}
            className="p-5 absolute top-0 left-0 right-0"
            style={{
              resizeMode: "contain",
              opacity: fadeAniDia,
              height: 200,
              width: widthFull,
            }}
          />
          <AnimatedImage
            source={abouttarde}
            className="p-5 absolute top-0 left-0 right-0"
            style={{
              resizeMode: "contain",
              opacity: fadeAniTarde,
              height: 200,
              width: widthFull,
            }}
          />

          <Image
            source={saulo}
            className="justify-center items-center"
            style={{ width: 150, height: 150, resizeMode: "contain" }}
          />
        </View>
        <View className="justify-center items-center p-2 pt-4">
          <View className="justify-around item-center flex-row space-x-1">
            <View className="bg-salmon h-0.5 w-32 mt-0.5 mb-0.5"></View>
            <View className="bg-salmon h-2 w-2 rounded-xl"></View>
            <View className="bg-salmon h-0.5 w-32 mt-0.5 mb-0.5"></View>
          </View>

          <View className="border-salmon border-l-2 border-r-2 border-b-4 p-4 mb-2 rounded-xl">
            <Text className="text-black text-justify leading-5">
              Me considero un desarrollador web con mucha imaginación y con
              ganas de crear nuevas y originales interfaces web. Actualmente, mi
              campo es el frontend centrado en el uso de ReactJs, aunque también
              he trabajado con Python Django y otros frameworks. Me interesa no
              solo que el código se vea limpio y ágil, sino también crear un
              recorrido placentero visualmente para los usuarios. Pero dejemos
              de hablar de mí y conozcamos un poco más sobre ... mi.
            </Text>
          </View>

          <View>
            <Card
              border="white"
              img={watching}
              title={"¿Pelis, Series...?"}
              description={
                "Me gusta mucho ver películas, ¿y a quién no?. Aunque soy más de películas clásicas, no importa lo malas que puedan llegar a ser. Y como pueden ver, Studio Ghibli me trae muchas alegrías"
              }
            />
            <Card
              border="white"
              img={music}
              title={"Tesoros ocultos!"}
              description={
                "La música y la escritura ocupan una gran parte de mi vida, me gusta buscar nueva música, descubrir nuevos artistas y estilos extraños. En cuanto a la escritura, suelo usarla como una forma de transmitir las cosas que pasan por mi cabeza, a veces se muestra a alguien, a veces queda para uno."
              }
            />
            <Card
              border="white"
              img={read}
              title={"Nuevos mundos"}
              description={
                "Libros de ciencia ficción. Ese tipo de libros son los que me gustan. Si digo que te transportan a mundos inexistentes sería un cliché, pero algunos lo hacen... Quiero decir, tu mente, no tu cuerpo físico."
              }
            />
            <Card
              border="white"
              img={programing}
              title={"Alquimia tecnológica"}
              description={
                "Programación!, la magia que ocurre detrás de mi teléfono celular, el santo grial de la tecnología, el... sí, sí, sí, ya se entendió. Me gusta la programación."
              }
            />
          </View>
        </View>

        {/* <View className="justify-center items-center">
          <Image
            source={bichito2}
            style={{ width: 100, height: 100, resizeMode: "contain" }}
          />
        </View> */}

        <View
          className="border-salmon border-t-4 mt-5 bg-salmon"
          style={{ width: widthFull }}
        >
          <Text className="text-lg text-mostaza pt-2 text-center border-salmon border-b-2 pb-2">
            Kiki tiene mi CV, atrapala!
          </Text>

          <ImageBackground
            source={sky}
            style={(styles.background, { width: widthFull })}
            className="h-40 items-center justify-center"
          >
            <Animated.View
              style={[
                {
                  transform: [{ translateX }, { scaleX }],
                },
              ]}
            >
              <Link
                className="justify-center items-center flex p-0 m-0 h-40"
                href="https://drive.google.com/file/d/1213M4XrcmpvVOmyzF03yxlh5Wed4FFss/view?usp=drive_link"
              >
                <Image source={kiki} style={styles.image} />
              </Link>
            </Animated.View>
          </ImageBackground>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
  },
  image: {
    resizeMode: "contain",
    width: 150,
    height: 100,
  },
});
