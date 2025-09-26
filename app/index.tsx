import React from "react";
import { View, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import * as Location from "expo-location";
import StartScreen from "@/app/start";

export default function Gate() {
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const perm = await Location.requestForegroundPermissionsAsync();
        if (!perm.granted) {
          router.replace("/wiki");
          return;
        }
        const pos = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Lowest
        });
        const [place] = await Location.reverseGeocodeAsync(pos.coords);
        const cc = (place?.isoCountryCode ?? "").toUpperCase();

        if (cc !== "UA") {
          router.replace("/wiki");
        } else {
          if (alive) setReady(true);
        }
      } catch {
        router.replace("/wiki");
      }
    })();
    return () => { alive = false; };
  }, []);

  if (!ready) {
    return (
      <View style={{ flex:1, alignItems:"center", justifyContent:"center" }}>
        <ActivityIndicator />
      </View>
    );
  }
  return <StartScreen />;
}

