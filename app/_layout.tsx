import {SplashScreen, Stack, usePathname} from "expo-router";
import {useFonts} from "expo-font";
import {useEffect} from "react";
import {OneSignal, LogLevel} from 'react-native-onesignal';
import appsFlyer from 'react-native-appsflyer';
// @ts-ignore
import firebase from "firebase/compat";

appsFlyer.initSdk(
  {
    isDebug: true,
    appId: '78xXxXx35',
    devKey: 'UsxXxXxXxed',
    onInstallConversionDataListener: true,
    timeToWaitForATTUserAuthorization: 10,
    onDeepLinkListener: true,
  },
  (result) => {
    console.log(result);
  },
  (error) => {
    console.error(error);
  }
);

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const pathname = usePathname();

  useEffect(() => {
    // Enable verbose logging for debugging (remove in production)
    OneSignal.Debug.setLogLevel(LogLevel.Verbose);
    // Initialize with your OneSignal App ID
    OneSignal.initialize('4d9e8adf-7445-42e7-8894-dcf3d8b56c30');
    // Use this method to prompt for push notifications.
    // We recommend removing this method after testing and instead use In-App Messages to prompt for notification permission.
    OneSignal.Notifications.requestPermission(false);

    firebase.analytics().logScreenView({
      screen_name: pathname,
      screen_class: pathname,
    }).catch(() => {});
  }, [pathname]);

  const [loaded] = useFonts({
    Baloo2Bold: require('@/assets/fonts/Baloo2-Bold.ttf'),
    Baloo2ExtraBold: require('@/assets/fonts/Baloo2-ExtraBold.ttf'),
    Baloo2Medium: require('@/assets/fonts/Baloo2-Medium.ttf'),
    Baloo2Regular: require('@/assets/fonts/Baloo2-Regular.ttf'),
    Baloo2SemiBold: require('@/assets/fonts/Baloo2-SemiBold.ttf'),
    Courgette: require('@/assets/fonts/Courgette-Regular.ttf'),
    Fredoka: require('@/assets/fonts/Fredoka-Medium.ttf'),
  });

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return (
    <Stack/>
  );
}
