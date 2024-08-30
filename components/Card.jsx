import { View, Text, Dimensions, Image } from "react-native";

export function Card({ img, title, description, border }) {
  let widthFull = Dimensions.get("window").width;
  return (
    <View className="relative rounded-tl-xl rounded-bl-xl mb-2 overflow-hidden h-44 border-r-4 border-salmon">
      <Image
        className="absolute top-0 left-0 right-0 bottom-0 z-0"
        style={{ width: widthFull, resizeMode: "cover", height: 200 }}
        source={img}
      />
      <View
        className="border-r-2 h-44 justify-center z-10"
        style={{ borderColor: border }}
      >
        <View className="bg-black/50 ml-5 p-3 rounded-tl-xl rounded-bl-xl">
          <Text className="mb-1 text-white text-center font-bold text-lg">
            {title}
          </Text>
          <Text className="text-white text-justify">{description}</Text>
        </View>
      </View>
    </View>
  );
}
