import {Image, Modal, Pressable, StyleSheet, View} from "react-native";
import {LinearGradient} from "expo-linear-gradient";
import Text from "@/components/ui/text";
import {Button} from "@/components/ui/button";
import Icon from "@/components/icons/Icon";
import {router, useLocalSearchParams} from "expo-router";
import React from "react";

type Props = {
  variant: "win" | "lose",
  visible: boolean,
  lives: number,
};

export function FinishModal({ variant, visible, lives }: Props) {
  const { id } = useLocalSearchParams<{ id: string; mode?: string }>();
  return (
    <Modal
      transparent visible={visible}
      animationType="fade"
    >
      <Pressable style={styles.container}>
        <Pressable style={styles.win}>
          <View >
            <LinearGradient
              colors={["#2BD5E8", "#8864E8"]}
              style={{
                paddingHorizontal: 60,
                paddingVertical: 55,
                borderRadius: 21,
                borderWidth: 3.5,
                borderColor: "#fff",
            }}>
              <View style={{}}>
                <LinearGradient
                  colors={["#43BCF0", "#541896", "#711280"]}
                  style={{
                    paddingHorizontal: 36,
                    paddingVertical: 28,
                    borderRadius: 21
                }}>
                  <Text style={{color: "#fff", textTransform: "uppercase", fontSize: 26.5}}>
                    {variant === "win" ? "you won" : "you lost"}!
                  </Text>
                </LinearGradient>
              </View>
              <View style={{
                position: "absolute",
                bottom: 5,
                left: 42,
                zIndex: 2,
                flexDirection: "row",
                padding: 10,
                gap: 52,
              }}>
                {Array.from({length: lives}).map((_, index) => (
                  <Image
                    key={index}
                    source={require("@/assets/icons/star.png")}
                    style={{
                      height: 32,
                      width: 32,
                      opacity: 0.9,
                    }}
                  />
                ))}
              </View>
            </LinearGradient>
          </View>
          <View style={styles.buttons}>
            <View style={styles.homeButton}>
              <Button
                content={<Icon name="home" />}
                onPress={() => router.back()}
                variant="bigIcon"
              />
            </View>
            {id === "8" && variant === "win" || (
              <View>
                <Button
                  style={variant === "lose" && {transform: [{ scaleX: -1 }],}}
                  content={<Icon name="arrow" />}
                  onPress={() => {
                    if (variant === "lose") {
                      router.replace(`/levels/${id}`);
                      return;
                    }
                    router.replace(`/levels/${Number( id ) + 1}`);
                  }}
                  variant="bigIcon"
                />
            </View>
            )}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor:'rgba(0,0,0,0.4)',
    alignItems:'center',
    justifyContent:'center',
    zIndex: 999,
    width: "100%",
    height:"100%",
    position:"absolute",
  },
  buttons: {
    paddingHorizontal: 64,
    justifyContent:"space-between",
    alignItems:"center",
    flexDirection:"row",
  },
  homeButton: {

  },
  win: {
    gap: 20
  },
});
