import DrawerToggle from "@/components/share/drawer-toggle";
import { message } from "@/components/share/message-provider";
import BackToPreviousIcon from "@/components/share/previous";
import LoadingSpinner from "@/components/share/spinner";
import { colors, fontSize } from "@/constants/tokens";
import { REACT_BACKEND_URL } from "@/constants/utils";
import { useGetAccount } from "@/hooks/useGetAccount";
import {
  useLogoutMutation,
  useUpdateProfileMutation,
} from "@/redux/api/accountApi";
import { useUploadSingleFileMutation } from "@/redux/api/fileApi";
import { useAppDispatch } from "@/redux/hooks";
import { setLogoutAction } from "@/redux/slice/accountSlice";
import { IRNFile } from "@/types/backend";
import { inputValidator } from "@/utils/validator";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import type { ElementRef } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

const AccountScreen = () => {
  const { user } = useGetAccount();

  const [logout] = useLogoutMutation();
  const [update, { isLoading }] = useUpdateProfileMutation();
  const [upload] = useUploadSingleFileMutation();

  const [gender, setGender] = useState(user?.gender ?? "Male");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const firstNameRef = useRef(user?.firstName ?? "");
  const lastNameRef = useRef(user?.lastName ?? "");
  const emailRef = useRef(user?.email ?? "");
  const passwordRef = useRef("");
  const confirmPasswordRef = useRef("");

  const firstNameInputRef = useRef<ElementRef<typeof TextInput>>(null);
  const lastNameInputRef = useRef<ElementRef<typeof TextInput>>(null);
  const emailInputRef = useRef<ElementRef<typeof TextInput>>(null);
  const passwordInputRef = useRef<ElementRef<typeof TextInput>>(null);
  const confirmPasswordInputRef = useRef<ElementRef<typeof TextInput>>(null);

  const dispatch = useAppDispatch();
  const router = useRouter();

  useEffect(() => {
    setGender(user.gender);
    setSelectedImage(null);
    setShowPassword(false);
    setShowConfirmPassword(false);

    firstNameRef.current = user.firstName ?? "";
    lastNameRef.current = user.lastName ?? "";
    emailRef.current = user.email ?? "";

    firstNameInputRef.current?.setNativeProps({ text: user.firstName ?? "" });
    lastNameInputRef.current?.setNativeProps({ text: user.lastName ?? "" });
    emailInputRef.current?.setNativeProps({ text: user.email ?? "" });
  }, [user]);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Permission required",
        "Please allow access to your photos to change your profile image."
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    const validateFields = [
      { ref: emailRef, name: "email" },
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
    let uploadedFileName = user.image;
    if (selectedImage) {
      const file: IRNFile = {
        uri: selectedImage,
        name: `profile.jpg`,
        type: "image/jpeg",
      };
      const uploadResponse = await upload({
        file,
        folder_type: "user",
      }).unwrap();
      if (!uploadResponse?.result?.fileName) {
        message.error("Failed to upload profile image");
        return;
      }
      uploadedFileName = uploadResponse.result.fileName;
    }
    const res = await update({
      email: emailRef.current,
      firstName: firstNameRef.current,
      lastName: lastNameRef.current,
      password: passwordRef.current ?? undefined,
      gender,
      image: uploadedFileName,
    }).unwrap();
    if (res?.result) {
      await AsyncStorage.multiSet([
        ["accessToken", res.result.accessToken],
        ["refreshToken", res.result.refreshToken],
      ]);
      router.push("/(drawer)/(tabs)/quiz");
      message.success(res.message);
    } else {
      message.error(res.message);
    }
  };

  const handleLogout = async () => {
    const refreshToken = await AsyncStorage.getItem("refreshToken");
    if (!refreshToken) {
      message.error("Refresh token is empty");
      return;
    }
    const res = await logout({ refreshToken }).unwrap();
    if (res?.result) {
      AsyncStorage.multiRemove(["accessToken", "refreshToken"]);
      dispatch(setLogoutAction());
      router.replace("/landing");
      message.success(res.message);
    } else {
      message.error(res.message);
    }
  };

  const imageSource = selectedImage
    ? { uri: selectedImage }
    : user.image
    ? {
        uri: `${REACT_BACKEND_URL}/uploads/images/user/${user.image}`,
      }
    : undefined;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <BackToPreviousIcon />
        <DrawerToggle />
      </View>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Account</Text>
            <Text style={styles.title}>Information</Text>
          </View>
          <Text style={styles.subtitle}>
            Update your profile information and password.
          </Text>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarWrapper}>
              {imageSource ? (
                <Image source={imageSource} style={styles.avatar} />
              ) : (
                <View style={styles.emptyAvatar}>
                  <MaterialIcons
                    name="person"
                    size={55}
                    color={colors.inputColor}
                  />
                </View>
              )}
              <Pressable
                onPress={pickImage}
                style={({ pressed }) => [
                  styles.cameraButton,
                  pressed && styles.cameraButtonPressed,
                ]}
              >
                <Feather name="camera" size={18} color="#FFFFFF" />
              </Pressable>
            </View>
            <Text style={styles.changePhotoText}>Change profile photo</Text>
          </View>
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
                  defaultValue={user?.firstName ?? ""}
                  placeholder="First name"
                  placeholderTextColor={colors.minimumTrackTintColor}
                  style={styles.input}
                  autoCapitalize="words"
                  returnKeyType="next"
                  onChangeText={(text) => {
                    firstNameRef.current = text;
                  }}
                />
              </View>
              <View style={[styles.inputWrapper, styles.nameInput]}>
                <TextInput
                  ref={lastNameInputRef}
                  defaultValue={user?.lastName ?? ""}
                  placeholder="Last name"
                  placeholderTextColor={colors.minimumTrackTintColor}
                  style={styles.input}
                  autoCapitalize="words"
                  returnKeyType="next"
                  onChangeText={(text) => {
                    lastNameRef.current = text;
                  }}
                />
              </View>
            </View>
            <View style={styles.inputWrapper}>
              <MaterialIcons name="email" size={25} color={colors.inputColor} />
              <TextInput
                ref={emailInputRef}
                defaultValue={user?.email ?? ""}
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
            <View style={styles.passwordTitleWrapper}>
              <Text style={styles.passwordTitle}>Change Password</Text>
              <Text style={styles.passwordSubtitle}>
                Leave blank if you don't want to change it.
              </Text>
            </View>
            <View style={styles.inputWrapper}>
              <MaterialIcons name="lock" size={25} color={colors.inputColor} />
              <TextInput
                ref={passwordInputRef}
                placeholder="New password"
                placeholderTextColor={colors.minimumTrackTintColor}
                style={styles.input}
                secureTextEntry={!showPassword}
                returnKeyType="next"
                onChangeText={(text) => {
                  passwordRef.current = text;
                }}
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
                placeholder="Confirm new password"
                placeholderTextColor={colors.minimumTrackTintColor}
                style={styles.input}
                secureTextEntry={!showConfirmPassword}
                returnKeyType="done"
                onChangeText={(text) => {
                  confirmPasswordRef.current = text;
                }}
                onSubmitEditing={handleSave}
              />
              <Pressable
                onPress={() => setShowConfirmPassword((prev) => !prev)}
              >
                <Feather
                  name={showConfirmPassword ? "eye-off" : "eye"}
                  size={22}
                  color={colors.inputColor}
                />
              </Pressable>
            </View>
          </View>
          {isLoading ? (
            <View style={styles.saveButton}>
              <LoadingSpinner />
            </View>
          ) : (
            <Pressable
              style={({ pressed }) => [
                styles.saveButton,
                pressed && styles.saveButtonPressed,
              ]}
              onPress={handleSave}
            >
              <Feather name="save" size={19} color="#141414" />
              <Text style={styles.buttonText}>Save Changes</Text>
            </Pressable>
          )}
          <Pressable
            style={({ pressed }) => [
              styles.logoutButton,
              pressed && styles.logoutButtonPressed,
            ]}
            onPress={handleLogout}
          >
            <MaterialIcons name="logout" size={20} color={colors.primary} />
            <Text style={styles.logoutButtonText}>Logout</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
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
  scrollContent: {
    paddingTop: 42,
    paddingBottom: 35,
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
    marginBottom: 20,
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 22,
  },
  avatarWrapper: {
    position: "relative",
  },
  avatar: {
    width: 105,
    height: 105,
    borderRadius: 53,
  },
  emptyAvatar: {
    width: 105,
    height: 105,
    borderRadius: 53,
    backgroundColor: "#242424",
    alignItems: "center",
    justifyContent: "center",
  },
  cameraButton: {
    position: "absolute",
    right: -2,
    bottom: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#141414",
  },
  cameraButtonPressed: {
    transform: [{ scale: 0.92 }],
    opacity: 0.85,
  },
  changePhotoText: {
    color: colors.primary,
    fontSize: fontSize.sm - 1,
    fontWeight: "600",
    marginTop: 8,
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
  passwordTitleWrapper: {
    marginTop: 8,
    marginBottom: 2,
  },
  passwordTitle: {
    color: colors.text,
    fontSize: fontSize.base,
    fontWeight: "700",
  },
  passwordSubtitle: {
    color: colors.inputColor,
    fontSize: fontSize.sm - 2,
    marginTop: 3,
  },
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderRadius: 17,
    height: 52,
    backgroundColor: colors.primary,
  },
  buttonText: {
    fontWeight: "700",
    fontSize: fontSize.base - 2,
    color: "#141414",
  },
  saveButtonPressed: {
    backgroundColor: "#d93238",
    transform: [{ scale: 0.97 }],
    opacity: 0.95,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 52,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.primary,
    marginTop: 10,
  },
  logoutButtonText: {
    color: colors.primary,
    fontSize: fontSize.base - 2,
    fontWeight: "700",
  },
  logoutButtonPressed: {
    backgroundColor: "#2A1618",
    transform: [{ scale: 0.97 }],
  },
});

export default AccountScreen;
