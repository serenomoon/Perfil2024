import { View, StyleSheet, Dimensions } from "react-native";

export function Screen({ children }) {
  let widthFull = Dimensions.get("window").width;
  let heightFull = Dimensions.get("window").height;
  return (
    <View style={(styles.container, { height: heightFull, width: widthFull })}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
  },
});
