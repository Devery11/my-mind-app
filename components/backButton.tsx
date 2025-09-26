import {Button} from "@/components/ui/button";
import Icon from "@/components/icons/Icon";
import {router} from "expo-router";
import {StyleSheet, View} from "react-native";
import React from "react";

export const BackButton = () => {
  return (
    <View style={styles.backButton}>
      <Button
        content={<Icon name="arrow" />}
        onPress={() => router.back()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  backButton: {
    position: "absolute",
    left: 25,
    top: 57,
    transform: [{ scaleX: -1 }],
  },
});
