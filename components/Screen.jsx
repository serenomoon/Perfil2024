import { View } from "react-native";
import { ImageBackground, StyleSheet } from "react-native";
import webback from "./img/webback.jpg";

export function Screen({ children }) {
  return (
    <View style={styles.container}>
      <ImageBackground source={webback} style={styles.image}>
        {children}
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
  },
  image: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
  },
});
