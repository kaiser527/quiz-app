import LoadingAccount from "@/components/share/loading";
import { message, MessageProvider } from "@/components/share/message-provider";
import { useGetAccount } from "@/hooks/useGetAccount";
import { useFetchAccountQuery } from "@/redux/api/accountApi";
import { useAppDispatch } from "@/redux/hooks";
import { setRefreshTokenAction } from "@/redux/slice/accountSlice";
import { persistor, store } from "@/redux/store";
import { authEvents } from "@/services/auth-events";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { skipToken } from "@reduxjs/toolkit/query";
import {
  DarkTheme,
  Redirect,
  Stack,
  ThemeProvider,
  usePathname,
  useRouter,
  useSegments,
} from "expo-router";
import * as ScreenOrientation from "expo-screen-orientation";
import { StatusBar } from "expo-status-bar";
import { ReactNode, useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

const LayoutApp = ({ children }: { children: ReactNode }) => {
  const { isRefreshToken } = useGetAccount();

  const dispatch = useAppDispatch();
  const router = useRouter();

  useEffect(() => {
    return authEvents.subscribe((event) => {
      if (event === "refresh-failed") {
        dispatch(setRefreshTokenAction(true));
      }
    });
  }, [dispatch]);

  useEffect(() => {
    const handleErrorRefreshToken = async () => {
      if (isRefreshToken) {
        await AsyncStorage.multiRemove(["accessToken", "refreshToken"]);
        dispatch(setRefreshTokenAction(false));
        message.error("Your session is ended please login");
        router.replace("/landing");
      }
    };
    handleErrorRefreshToken();
  }, [isRefreshToken]);

  return <>{children}</>;
};

const AuthLoader = ({ children }: { children: ReactNode }) => {
  const pathName = usePathname();
  const { isAuthenticated } = useGetAccount();

  const skipList = ["/login", "/register", "/about", "/landing"];
  const shouldSkip = skipList.includes(pathName);

  const { isLoading } = useFetchAccountQuery(
    shouldSkip || !isAuthenticated ? skipToken : undefined
  );

  if (isLoading) return <LoadingAccount />;

  return <>{children}</>;
};

const RootLayout = () => {
  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <PersistGate persistor={persistor}>
          <MessageProvider>
            <LayoutApp>
              <AuthLoader>
                <ThemeProvider value={DarkTheme}>
                  <SafeAreaProvider>
                    <RootNavigation />
                    <StatusBar style="light" />
                  </SafeAreaProvider>
                </ThemeProvider>
              </AuthLoader>
            </LayoutApp>
          </MessageProvider>
        </PersistGate>
      </Provider>
    </GestureHandlerRootView>
  );
};

const RootNavigation = () => {
  const { isAuthenticated } = useGetAccount();
  const segments = useSegments();

  const inAuthGroup = segments[0] === "(auth)";
  const inDrawerGroup = segments[0] === "(drawer)";

  if (isAuthenticated && inAuthGroup) {
    return <Redirect href="/(drawer)/(tabs)/quiz" />;
  }

  if (!isAuthenticated && inDrawerGroup) {
    return <Redirect href="/(auth)/landing" />;
  }

  return (
    <Stack>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
    </Stack>
  );
};

export default RootLayout;
