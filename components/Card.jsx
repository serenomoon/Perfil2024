import { View, Text, ImageBackground } from "react-native";

export function Card({ img, title, description, border }) {
  return (
    <ImageBackground
      className="rounded-tl-xl rounded-bl-xl mb-2 overflow-hidden h-44 border-r-4 border-salmon"
      source={img}
    >
      <View
        className="border-r-2 h-44 justify-center"
        style={{ borderColor: border }}
      >
        <View className="bg-black/50 ml-5 p-3 rounded-tl-xl rounded-bl-xl">
          <Text className="mb-1 text-white text-center font-bold text-lg">
            {title}
          </Text>
          <Text className="text-white text-justify">{description}</Text>
        </View>
      </View>
    </ImageBackground>
  );
}
