import { Image, View, Text } from "react-native";
import favicon from "./img/favicon.png";

export const Logo = (props) => (
  <View className="flex-row justify-center items-center">
    <Image
      source={favicon}
      {...props}
      style={{ width: 50, height: 50, resizeMode: "contain" }}
    />
    <Text className="text-white text-xl font-bold">Saulo Fernández</Text>
  </View>
);
