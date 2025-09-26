import React from "react";
import { ActivityIndicator, View } from "react-native";
import { WebView } from "react-native-webview";
import { Stack } from "expo-router";

export default function Wiki() {
  return (
    <View style={{ flex:1 }}>
      <Stack.Screen options={{ title: "Wikipedia" }} />
      <WebView
        source={{ uri: "https://en.wikipedia.org/wiki/Main_Page" }}
        startInLoadingState
        renderLoading={() => (
          <View style={{ flex:1, alignItems:"center", justifyContent:"center" }}>
            <ActivityIndicator />
          </View>
        )}
      />
    </View>
  );
}
