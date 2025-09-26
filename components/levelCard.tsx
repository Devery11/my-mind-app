import {router} from "expo-router";
import {Image, Pressable, StyleSheet, View} from "react-native";
import {LevelCardItem} from "@/types/levelCardItem";
import {LevelsMap} from "@/types/levelsMap";
import {useAsyncStorage} from "@/hooks/useAsyncStorage";

type LevelCardProps = {
  item: LevelCardItem,
  levels: LevelsMap,
}

export const LevelCard = ({ item, levels }: LevelCardProps) => {

  const { isLoading } = useAsyncStorage();

  return isLoading || (
    <Pressable
      style={{position: "relative"}}
      onPress={() => {
        if(levels[item.id]?.isAvailable || item.id === 1) {
          router.push(`/levels/${item.id}`);
        }
      }}>
      <View style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        zIndex: 2,
        alignItems: "center",
        flexDirection: "row",
        width: "100%",
        padding: 10,
        gap: 20,
      }}>
        {Array.from({length: levels[item.id]?.grate}).map((_, index) => (
          <Image
            key={index}
            source={require("@/assets/icons/star.png")}
            style={{
              height: 24,
              width: 24,
              opacity: 0.9,
            }}
          />
        ))}
      </View>
      <View style={{
        width: 130,
        height: 130,
        borderRadius: 12,
        overflow: "hidden"
      }}>
        <Image
          source={item.src}
          style={{ width: "100%", height: "100%" }}
          resizeMode="cover"
        />
        <View style={!(levels[item.id]?.isAvailable || item.id === 1) &&
          {
            ...StyleSheet.absoluteFillObject,
            backgroundColor: "rgba(0,0,0,0.5)"
          }}
        />
      </View>
    </Pressable>
  );
}
