import {StyleSheet, FlatList} from "react-native";
import {LevelId, levelLogos} from "@/assets/images/levels/logos/registry";
import {useCallback, useMemo, useState} from "react";
import {router, useFocusEffect} from "expo-router";
import {useAsyncStorage} from "@/hooks/useAsyncStorage";
import {LevelCardItem} from "@/types/levelCardItem";
import {LevelCard} from "@/components/levelCard";

export const Levels = () => {

  const data: LevelCardItem[] = useMemo(
    () => Object.entries(levelLogos)
      .map(([id, src]) => ({ id: Number(id) as LevelId, src })),
    []
  );

  const { levels, isLoading, reload } = useAsyncStorage();

  useFocusEffect(
    useCallback(() => {
      reload();
      return () => {};
    }, [])
  );

  return isLoading || (
    <FlatList
      data={data}
      numColumns={2}
      columnWrapperStyle={{gap: 20}}
      contentContainerStyle={styles.container}
      scrollEnabled={false}
      renderItem={({ item }) => <LevelCard item={item} levels={levels} />}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    marginTop: 40,
  },
  levelImage : {
    width: 130,
    height: 130
  },
});
