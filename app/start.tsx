import { Stack, router } from "expo-router";
import { Image, StyleSheet, View } from "react-native";
import {Button} from "@/components/ui/button";
import {LinearGradient} from "expo-linear-gradient";
import {useAsyncStorage} from "@/hooks/useAsyncStorage";
import {useEffect} from "react";

export default function StartScreen() {
  return (
    <LinearGradient
      colors={["#43BCF0", "#541896", "#711280"]}
      style={{height: "100%", width: "100%"}}
    >
      <View style={styles.container}>
        <Stack.Screen options={{ title: "", headerShown: false }} />
        <Image style={{marginTop: 257}} source={require("@/assets/images/logo-main-screen.png")} />

        <View style={styles.buttonContainer}>
          <Button content={"start"} variant={"text"} style={styles.button} size={"md"} onPress={() => router.replace("/home")} />
        </View>
      </View>
    </LinearGradient>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  buttonContainer: {
    position: "absolute",
    bottom: 130,
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    height: 40,
    width: 160,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "700" },
});
