import {Stack} from "expo-router";
import {LinearGradient} from "expo-linear-gradient";
import {Image, StyleSheet, Text, View} from "react-native";
import React from "react";
import {BackButton} from "@/components/backButton";
import TextUi from "@/components/ui/text";
import {SafeAreaView} from "react-native-safe-area-context";

type Props = {
  variant: "home" | "game";
  children?: React.ReactNode;
  levelId?: number;
  lives?: number;
};

export const Header = ({ variant, levelId, children, lives }:Props) => {
  return (
    <View>
      <Stack.Screen options={{ title: "", headerShown: false }} />
      <LinearGradient colors={["#43BCF0", "#571280"]} style={styles.header}>
        {!(variant === "game" && lives) ? (
          <>
            <View style={styles.logo}>
              <Text style={styles.upperLogoText}>MY</Text>
              <Text style={styles.lowerLogoText}>Mind</Text>
            </View>
            {children}
          </>
        ) : (
          <>
            <BackButton />
              <View style={styles.livesContainer}>
                {Array.from({ length: lives }).map((_, index) => (
                  <Image key={index} style={styles.live} source={require("@/assets/icons/heart.png")}/>
                ))}
              </View>
            <LinearGradient
              colors={["#00FFB2", "#24BFC9"]}
              style={styles.levelCounter}
            >
              <View>
                <TextUi style={{color: "#fff"}}>{levelId}/8</TextUi>
              </View>
            </LinearGradient>
          </>
        )}
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  livesContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    marginTop: 48,
    gap: 5
  },
  live: {
    width: 32,
    height: 30,
  },
  header: {
    height: 102,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    marginTop: 52,
    paddingVertical: 10,
  },
  upperLogoText: {
    color:"#fff",
    fontFamily: "Courgette",
    fontSize:14.8,
    position: "absolute",
    left: 12,
    zIndex: 1,
  },
  lowerLogoText: {
    fontFamily: "Fredoka",
    color: "#63ECFB",
    fontSize: 28.28
  },
  levelCounter: {
    position: "absolute",
    top: 60,
    right: 25,
    borderRadius: 71,
    height:30,
    width:48,
    justifyContent: "center",
    alignItems: "center",
  },
});
