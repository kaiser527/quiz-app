import DrawerToggle from "@/components/share/drawer-toggle";
import { message } from "@/components/share/message-provider";
import BackToPreviousIcon from "@/components/share/previous";
import LoadingSpinner from "@/components/share/spinner";
import { colors, fontSize } from "@/constants/tokens";
import { useLoginMutation } from "@/redux/api/accountApi";
import { useAppDispatch } from "@/redux/hooks";
import { setLoginAction } from "@/redux/slice/accountSlice";
import { inputValidator } from "@/utils/validator";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { ElementRef } from "react";

const LoginScreen = () => {
  const [login, { isLoading }] = useLoginMutation();

  const [showPassword, setShowPassword] = useState(false);

  const emailRef = useRef("");
  const passwordRef = useRef("");
  const emailInputRef = useRef<ElementRef<typeof TextInput>>(null);
  const passwordInputRef = useRef<ElementRef<typeof TextInput>>(null);

  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleReset = () => {
    emailRef.current = "";
    passwordRef.current = "";
    emailInputRef.current?.clear();
    passwordInputRef.current?.clear();
  };

  const handleLogin = async () => {
    const validateFields = [
      { ref: emailRef, name: "email" },
      { ref: passwordRef, name: "password" },
    ];
    const { isValid, output } = inputValidator(validateFields);
    if (!isValid) {
      message.error(`${output} is not allowed to be empty`);
      return;
    }
    const res = await login({
      email: emailRef.current,
      password: passwordRef.current,
    }).unwrap();
    if (res?.result) {
      await AsyncStorage.multiSet([
        ["accessToken", res.result.accessToken],
        ["refreshToken", res.result.refreshToken],
      ]);
      dispatch(setLoginAction());
      handleReset();
      router.replace("/(drawer)/(tabs)/quiz");
      message.success(res.message);
    } else {
      message.error(res.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <BackToPreviousIcon />
        <DrawerToggle />
      </View>
      <View style={styles.main}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Hey,</Text>
          <Text style={styles.title}>Welcome Back</Text>
        </View>
        <Text style={styles.subtitle}>
          Login to continue your learning journey.
        </Text>
        <View style={styles.inputGroup}>
          <View style={styles.inputWrapper}>
            <MaterialIcons name="email" size={26} color={colors.inputColor} />
            <TextInput
              ref={emailInputRef}
              placeholder="Enter your email"
              placeholderTextColor={colors.minimumTrackTintColor}
              style={styles.input}
              onChangeText={(text) => (emailRef.current = text)}
            />
          </View>
          <View style={styles.inputWrapper}>
            <MaterialIcons name="lock" size={26} color={colors.inputColor} />
            <TextInput
              ref={passwordInputRef}
              placeholder="Enter your password"
              placeholderTextColor={colors.minimumTrackTintColor}
              style={styles.input}
              secureTextEntry={!showPassword}
              onChangeText={(text) => (passwordRef.current = text)}
            />
            <Pressable onPress={() => setShowPassword((prev) => !prev)}>
              <Feather
                name={showPassword ? "eye-off" : "eye"}
                size={22}
                color={colors.inputColor}
              />
            </Pressable>
          </View>
        </View>
        {isLoading ? (
          <View style={styles.loginButton}>
            <LoadingSpinner />
          </View>
        ) : (
          <Pressable
            style={({ pressed }) => [
              styles.loginButton,
              pressed && styles.loginButtonPressed,
            ]}
            onPress={() => handleLogin()}
          >
            <Text style={styles.buttonText}>Login</Text>
          </Pressable>
        )}
        <Pressable
          style={({ pressed }) => [
            styles.signupWrapper,
            pressed && styles.signupPressed,
          ]}
          onPress={() => router.push("/register")}
        >
          <Text style={{ color: colors.text }}>
            Don't have account? <Text style={styles.signupLink}>Sign up</Text>
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#141414",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  socialPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  signupWrapper: {
    marginTop: 24,
    alignSelf: "center",
  },
  signupPressed: {
    opacity: 0.6,
    transform: [{ scale: 0.98 }],
  },
  main: {
    paddingTop: 50,
  },
  titleContainer: {
    marginBottom: 23,
  },
  title: {
    fontSize: fontSize.lg + 3,
    color: colors.text,
    fontWeight: 700,
  },
  subtitle: {
    color: colors.inputColor,
    fontSize: fontSize.sm - 1.5,
    marginBottom: 12,
  },
  inputGroup: {
    gap: 12,
    marginBottom: 18,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: colors.inputColor,
    borderWidth: 1,
    borderRadius: 17,
    height: 52,
    marginTop: 8,
    paddingHorizontal: 15,
  },
  input: {
    height: "100%",
    color: colors.text,
    marginLeft: 6,
    flex: 1,
  },
  loginButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderRadius: 17,
    height: 52,
    backgroundColor: colors.primary,
  },
  buttonText: {
    fontWeight: 700,
    fontSize: fontSize.base - 2,
  },
  loginButtonPressed: {
    backgroundColor: "#d93238",
    transform: [{ scale: 0.97 }],
    opacity: 0.95,
  },
  signupLink: {
    color: colors.primary,
    fontWeight: "600",
  },
});

export default LoginScreen;
