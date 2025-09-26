import { Text as RNText, type TextProps, StyleSheet } from "react-native";

enum Variant {
  ExtraBold = "Baloo2ExtraBold",
}

export default function Text(props: TextProps) {
  return <RNText {...props} style={[{ fontFamily: "Baloo2Regular", fontSize: 18}, props.style]} />;
}

export const Title = (p: TextProps) => (
  <RNText {...p} style={[{ fontFamily: "Baloo2ExtraBold", fontSize: 32 }, p.style]} />
);

// export const Medium = (p: TextProps) => (
//   <RNText {...p} style={[{ fontFamily: "Baloo2Medium" }, p.style]} />
// );
//
// export const Bold = (p: TextProps) => (
//   <RNText {...p} style={[{ fontFamily: "Baloo2Bold" }, p.style]} />
// );

export const Subtitle = (p: TextProps) => (
  <RNText {...p} style={[{ fontFamily: "Baloo2SemiBold", fontSize: 22 }, p.style]} />
);
