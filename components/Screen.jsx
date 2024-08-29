import { Dimensions, View } from "react-native";
import { ImageBackground, StyleSheet } from "react-native";
import webback from "./img/webback.jpg";

let widthFull = Dimensions.get("window").width;
let heightFull = Dimensions.get("window").height;

export function Screen({ children }) {
  return (
    <View style={(styles.container, { width: widthFull, height: heightFull })}>
      <ImageBackground
        source={webback}
        style={(styles.image, { width: widthFull, height: heightFull })}
      >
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
