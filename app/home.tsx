import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import {Button} from "@/components/ui/button";
import Icon from "@/components/icons/Icon";
import {Header} from "@/components/header";
import React from "react";
import {Background} from "@/components/ui/background";
import {Levels} from "@/components/levels";

export default function HomeScreen() {
  return (
      <Background source={require("@/assets/images/home-bg.png")}>
        <Header variant="home">
          <View style={styles.infoButton}>
            <Button
              content={<Icon name="info" />}
              onPress={() => router.push("/rules")}
            />
          </View>
        </Header>
        <Levels />
      </Background>
  );
}

const styles = StyleSheet.create({
  infoButton: {
    position: "absolute",
    right: 25,
    top: 57,
  },
});

