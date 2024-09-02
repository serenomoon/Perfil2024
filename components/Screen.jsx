import { View, StyleSheet } from "react-native";

export function Screen({ children, props }) {
  return <View style={(styles.container, { props })}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    display: "relative",
  },
});
