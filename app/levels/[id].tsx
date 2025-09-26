import {Header} from "@/components/header";
import {FlatList, StyleSheet, View} from "react-native";
import {router, useLocalSearchParams, useNavigation} from "expo-router";
import React from "react";
import {Background} from "@/components/ui/background";
import {levelAssets} from "@/assets/images/levels";
import GameMemory from "@/components/game";
import {useLives} from "@/hooks/useLives";

export default function LevelScreen () {
  const { id } = useLocalSearchParams<{ id: string; mode?: string }>();
  const { bg, images } = levelAssets[Number(id)];
  const { lives, reset, dead, lose} = useLives();

  return (
      <Background source={bg}>
        <Header variant="game" levelId={ Number(id) } lives={lives} />
        <View style={styles.container}>
          <GameMemory
            images={images}
            resetLives={reset}
            loseLive={lose}
            isDead={dead}
            lives={lives}
            levelId={Number(id)}
          />
        </View>
      </Background>
  );
}

const styles = StyleSheet.create({
  container : {
    flex: 1,
    paddingHorizontal: 39,
    justifyContent: "center",
    alignItems: "center",
  },
});
