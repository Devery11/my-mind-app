import React from "react";
import {ImageBackground} from "expo-image";
import {ImageSourcePropType, StyleSheet} from "react-native";

type Props = {
  source: ImageSourcePropType;
  children?: React.ReactNode;
};

export const Background = ({ children, source }: Props) => {

  return (
    <ImageBackground
      source={source}
      blurRadius={0}
      style={styles.bg}
      imageStyle={styles.bgImage}
      contentFit={"cover"}
    >
      {children}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bg: { flex: 1 },
  bgImage: { opacity: 1 },
});
