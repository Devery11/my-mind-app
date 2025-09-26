import React from "react";
import {
  Pressable, View, StyleSheet,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
  type TextStyle
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Text from "@/components/ui/text";

type Variant = "text" | "icon" | "bigIcon";
type Size = "sm" | "md" | "lg";

export type ButtonProps = {
  content: string | React.JSX.Element;
  onPress?: (e: GestureResponderEvent) => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: Variant;
  size?: Size;

  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;

  pressableProps?: Omit<React.ComponentProps<typeof Pressable>, "onPress" | "style">;
};

export const Button = ({ content, onPress, disabled, loading, variant = "icon", style, contentStyle, textStyle, pressableProps }: ButtonProps) => {
  const isDisabled = disabled || loading;

  return (
    <LinearGradient
      colors={["#43BCF0", "#541896", "#711280"]}
      style={{borderRadius: 50}}
    >
      <Pressable
        {...pressableProps}
        onPress={onPress}
        disabled={isDisabled}
        android_ripple={{ color: "rgba(0,0,0,0.1)" }}
        style={({ pressed }) => [
          styles.base,
          variantStyles[variant],
          isDisabled && styles.disabled,
          pressed && !isDisabled && styles.pressed,
          style,
        ]}
        accessibilityRole="button"
        // accessibilityLabel={content}
        accessibilityState={{ disabled: isDisabled, busy: loading }}
      >
        <View style={[styles.row, contentStyle]}>
          {variant === "text" ? (
            <Text
              style={[
                styles.text,
                textStyle,
              ]}
              numberOfLines={1}
            >
              {loading ? "…" : content}
            </Text>
          ) : (
            content
          )}
        </View>
      </Pressable>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#6EBCF7",
    borderRadius: 50,
    margin: 2,
  },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  text: {
    color: "#fff",
    fontSize: 24,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  pressed: { opacity: 0.85 },
  disabled: { opacity: 0.5 },
});

const variantStyles = StyleSheet.create({
  icon: { width: 30, height: 30, paddingVertical: 4, paddingHorizontal: 4 },
  bigIcon: { width: 40, height: 40, paddingVertical: 4, paddingHorizontal: 4 },
  text: { minHeight: 44, paddingVertical: 4, paddingHorizontal: 8 },
});
