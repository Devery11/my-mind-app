import {Header} from "@/components/header";
import React from "react";
import {StyleSheet, View} from "react-native";
import {LinearGradient} from "expo-linear-gradient";
import Text, {Subtitle} from "@/components/ui/text";
import {BackButton} from "@/components/backButton";

export default function RulesScreen() {
  return (
    <LinearGradient
      colors={["#541896", "#43BCF0"]}
      style={{height: "100%", width: "100%"}}
    >
      <View>
        <Header variant="home">
          <BackButton />
        </Header>
      </View>
      <View style={styles.container}>
        <Subtitle style={styles.title}>rules</Subtitle>
        <Text style={styles.content}>Lorem ipsum dolor sit amet consectetur. A ut sit pellentesque vel. Sit tincidunt praesent adipiscing in magna erat enim nec urna. Aliquet volutpat id arcu fames varius mus ultricies mollis. Adipiscing blandit cursus faucibus vel ullamcorper dignissim at...</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    marginTop: 40,
    alignItems: "center",
    paddingHorizontal: 25,
  },
  title: {
    color: "#fff",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  content: {
    color: "#fff",
    letterSpacing: 0,
    marginTop: 30,
  },
});
