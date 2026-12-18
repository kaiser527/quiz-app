import DrawerToggle from "@/components/share/drawer-toggle";
import { message } from "@/components/share/message-provider";
import BackToPreviousIcon from "@/components/share/previous";
import LoadingSpinner from "@/components/share/spinner";
import { colors, fontSize } from "@/constants/tokens";
import { useRegisterMutation } from "@/redux/api/accountApi";
import { inputValidator } from "@/utils/validator";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import type { ElementRef } from "react";
import { useRef, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const RegisterScreen = () => {
  const [register, { isLoading }] = useRegisterMutation();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [gender, setGender] = useState("Male");

  const firstNameRef = useRef("");
  const lastNameRef = useRef("");
  const emailRef = useRef("");
  const passwordRef = useRef("");
  const confirmPasswordRef = useRef("");

  const firstNameInputRef = useRef<ElementRef<typeof TextInput>>(null);
  const lastNameInputRef = useRef<ElementRef<typeof TextInput>>(null);
  const emailInputRef = useRef<ElementRef<typeof TextInput>>(null);
  const passwordInputRef = useRef<ElementRef<typeof TextInput>>(null);
  const confirmPasswordInputRef = useRef<ElementRef<typeof TextInput>>(null);

  const router = useRouter();

  const handleReset = () => {
    emailRef.current = "";
    passwordRef.current = "";
    confirmPasswordRef.current = "";
    firstNameRef.current = "";
    lastNameRef.current = "";

    firstNameInputRef.current?.clear();
    lastNameInputRef.current?.clear();
    emailInputRef.current?.clear();
    passwordInputRef.current?.clear();
    confirmPasswordInputRef.current?.clear();
  };

  const handleRegister = async () => {
    const validateFields = [
      { ref: emailRef, name: "email" },
      { ref: passwordRef, name: "password" },
      { ref: confirmPasswordRef, name: "confirmPassword" },
      { ref: firstNameRef, name: "firstName" },
      { ref: lastNameRef, name: "lastName" },
    ];
    const { isValid, output } = inputValidator(validateFields);
    if (!isValid) {
      message.error(`${output} is not allowed to be empty`);
      return;
    }
    if (passwordRef.current !== confirmPasswordRef.current) {
      message.warning("Password and confirm password not match");
      return;
    }
    const res = await register({
      email: emailRef.current,
      firstName: firstNameRef.current,
      lastName: lastNameRef.current,
      password: passwordRef.current,
      gender,
    }).unwrap();
    if (res?.result) {
      message.success(res.message);
      handleReset();
      router.push("/login");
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
          <Text style={styles.title}>Create</Text>
          <Text style={styles.title}>Your Account</Text>
        </View>
        <Text style={styles.subtitle}>
          Sign up to start your learning journey.
        </Text>
        <View style={styles.inputGroup}>
          <View style={styles.nameRow}>
            <View style={[styles.inputWrapper, styles.nameInput]}>
              <MaterialIcons
                name="person"
                size={24}
                color={colors.inputColor}
              />
              <TextInput
                ref={firstNameInputRef}
                placeholder="First name"
                placeholderTextColor={colors.minimumTrackTintColor}
                style={styles.input}
                autoCapitalize="words"
                returnKeyType="next"
                onChangeText={(text) => {
                  firstNameRef.current = text;
                }}
                onSubmitEditing={() => lastNameInputRef.current?.focus()}
              />
            </View>
            <View style={[styles.inputWrapper, styles.nameInput]}>
              <TextInput
                ref={lastNameInputRef}
                placeholder="Last name"
                placeholderTextColor={colors.minimumTrackTintColor}
                style={styles.input}
                autoCapitalize="words"
                returnKeyType="next"
                onChangeText={(text) => {
                  lastNameRef.current = text;
                }}
                onSubmitEditing={() => emailInputRef.current?.focus()}
              />
            </View>
          </View>
          <View style={styles.inputWrapper}>
            <MaterialIcons name="email" size={25} color={colors.inputColor} />
            <TextInput
              ref={emailInputRef}
              placeholder="Enter your email"
              placeholderTextColor={colors.minimumTrackTintColor}
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              onChangeText={(text) => {
                emailRef.current = text;
              }}
              onSubmitEditing={() => passwordInputRef.current?.focus()}
            />
          </View>
          <View style={styles.genderWrapper}>
            <View style={styles.genderHeader}>
              <MaterialIcons name="wc" size={24} color={colors.inputColor} />
              <Text style={styles.genderLabel}>Gender</Text>
            </View>
            <View style={styles.genderOptions}>
              {["Male", "Female", "Other"].map((item) => {
                const active = gender === item;
                return (
                  <Pressable
                    key={item}
                    onPress={() => setGender(item)}
                    style={[
                      styles.genderOption,
                      active && styles.genderOptionActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.genderText,
                        active && styles.genderTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
          <View style={styles.inputWrapper}>
            <MaterialIcons name="lock" size={25} color={colors.inputColor} />
            <TextInput
              ref={passwordInputRef}
              placeholder="Enter your password"
              placeholderTextColor={colors.minimumTrackTintColor}
              style={styles.input}
              secureTextEntry={!showPassword}
              returnKeyType="next"
              onChangeText={(text) => {
                passwordRef.current = text;
              }}
              onSubmitEditing={() => confirmPasswordInputRef.current?.focus()}
            />
            <Pressable onPress={() => setShowPassword((prev) => !prev)}>
              <Feather
                name={showPassword ? "eye-off" : "eye"}
                size={22}
                color={colors.inputColor}
              />
            </Pressable>
          </View>
          <View style={styles.inputWrapper}>
            <MaterialIcons
              name="lock-outline"
              size={25}
              color={colors.inputColor}
            />
            <TextInput
              ref={confirmPasswordInputRef}
              placeholder="Confirm your password"
              placeholderTextColor={colors.minimumTrackTintColor}
              style={styles.input}
              secureTextEntry={!showConfirmPassword}
              returnKeyType="done"
              onChangeText={(text) => {
                confirmPasswordRef.current = text;
              }}
              onSubmitEditing={handleRegister}
            />
            <Pressable onPress={() => setShowConfirmPassword((prev) => !prev)}>
              <Feather
                name={showConfirmPassword ? "eye-off" : "eye"}
                size={22}
                color={colors.inputColor}
              />
            </Pressable>
          </View>
        </View>
        {isLoading ? (
          <View style={styles.registerButton}>
            <LoadingSpinner />
          </View>
        ) : (
          <Pressable
            style={({ pressed }) => [
              styles.registerButton,
              pressed && styles.registerButtonPressed,
            ]}
            onPress={handleRegister}
          >
            <Text style={styles.buttonText}>Create Account</Text>
          </Pressable>
        )}
        <Pressable
          style={({ pressed }) => [
            styles.loginWrapper,
            pressed && styles.loginPressed,
          ]}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.loginText}>
            Already have an account? <Text style={styles.loginLink}>Login</Text>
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
  main: {
    paddingTop: 42,
  },
  titleContainer: {
    marginBottom: 18,
  },
  title: {
    fontSize: fontSize.lg + 3,
    color: colors.text,
    fontWeight: "700",
  },
  subtitle: {
    color: colors.inputColor,
    fontSize: fontSize.sm - 1.5,
    marginBottom: 16,
  },
  inputGroup: {
    gap: 10,
    marginBottom: 18,
  },
  nameRow: {
    flexDirection: "row",
    gap: 10,
  },
  nameInput: {
    flex: 1,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: colors.inputColor,
    borderWidth: 1,
    borderRadius: 17,
    height: 52,
    paddingHorizontal: 15,
  },
  input: {
    height: "100%",
    color: colors.text,
    marginLeft: 7,
    flex: 1,
  },
  genderWrapper: {
    borderColor: colors.inputColor,
    borderWidth: 1,
    borderRadius: 17,
    minHeight: 52,
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  genderHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  genderLabel: {
    color: colors.inputColor,
    fontSize: fontSize.sm - 1,
  },
  genderOptions: {
    flexDirection: "row",
    gap: 6,
  },
  genderOption: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
  },
  genderOptionActive: {
    backgroundColor: colors.primary,
  },
  genderText: {
    color: colors.inputColor,
    fontSize: fontSize.sm - 2,
  },
  genderTextActive: {
    color: colors.text,
    fontWeight: "600",
  },
  registerButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderRadius: 17,
    height: 52,
    backgroundColor: colors.primary,
  },
  buttonText: {
    fontWeight: "700",
    fontSize: fontSize.base - 2,
  },
  registerButtonPressed: {
    backgroundColor: "#d93238",
    transform: [{ scale: 0.97 }],
    opacity: 0.95,
  },
  loginWrapper: {
    marginTop: 22,
    alignSelf: "center",
  },
  loginText: {
    color: colors.text,
  },
  loginLink: {
    color: colors.primary,
    fontWeight: "600",
  },
  loginPressed: {
    opacity: 0.6,
    transform: [{ scale: 0.98 }],
  },
});

export default RegisterScreen;
