import { message } from "@/components/share/message-provider";
import { colors, fontSize } from "@/constants/tokens";
import { REACT_BACKEND_URL } from "@/constants/utils";
import { useUploadSingleFileMutation } from "@/redux/api/fileApi";
import { useUpdateUserMutation } from "@/redux/api/userApi";
import { IRNFile, IUser } from "@/types/backend";
import { inputValidator, selectValidator } from "@/utils/validator";
import { Feather, FontAwesome6, MaterialIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import type { ElementRef } from "react";
import CustomModal from "../parts/modal.custom";
import InputFields from "../parts/modal.input";
import SelectFields from "../parts/modal.select";

interface IProps {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
  dataInit?: IUser | null;
  setDataInit?: (v: IUser | null) => void;
}

const roleData = [
  { label: "User", value: "User" },
  { label: "Staff", value: "Staff" },
  { label: "Admin", value: "Admin" },
];

const genderData = [
  { label: "Male", value: "Male" },
  { label: "Female", value: "Female" },
  { label: "Other", value: "Other" },
];

const ModalUser = (props: IProps) => {
  const { isOpen, dataInit, setIsOpen, setDataInit } = props;

  const [update, { isLoading }] = useUpdateUserMutation();
  const [upload] = useUploadSingleFileMutation();

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [role, setRole] = useState(dataInit?.role ?? "User");
  const [gender, setGender] = useState(dataInit?.gender ?? "Male");
  const [isFocusRole, setIsFocusRole] = useState(false);
  const [isFocusGender, setIsFocusGender] = useState(false);

  const firstNameRef = useRef(dataInit?.firstName ?? "");
  const lastNameRef = useRef(dataInit?.lastName ?? "");
  const firstNameInputRef = useRef<ElementRef<typeof TextInput>>(null);
  const lastNameInputRef = useRef<ElementRef<typeof TextInput>>(null);

  useEffect(() => {
    if (dataInit?.id) {
      setGender(dataInit.gender);
      setRole(dataInit.role);
      setSelectedImage(null);
      firstNameRef.current = dataInit.firstName ?? "";
      lastNameRef.current = dataInit.lastName ?? "";
      firstNameInputRef.current?.setNativeProps({ text: dataInit.firstName });
      lastNameInputRef.current?.setNativeProps({ text: dataInit.lastName });
    }
  }, [dataInit]);

  const handleClose = () => {
    setDataInit && setDataInit(null);
    setSelectedImage(null);
    setIsOpen(false);
    firstNameRef.current = "";
    lastNameRef.current = "";
    firstNameInputRef.current?.clear();
    lastNameInputRef.current?.clear();
  };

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

  const handleConfirm = async () => {
    if (!dataInit?.id) return;
    const validateInputFields = [
      { ref: firstNameRef, name: "firstName" },
      { ref: lastNameRef, name: "lastName" },
    ];
    const validateSelectFields = [
      { label: "gender", value: gender },
      { label: "role", value: role },
    ];
    const selectValidate = selectValidator(validateSelectFields);
    const inputValidate = inputValidator(validateInputFields);
    if (!inputValidate.isValid) {
      message.warning(`${inputValidate.output} is not allowed to be empty`);
      return;
    }
    if (!selectValidate.isValid) {
      message.warning(`${selectValidate.output} must be selected`);
      return;
    }
    let uploadedFileName = dataInit?.image;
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
        message.error("Failed to upload user image");
        return;
      }
      uploadedFileName = uploadResponse.result.fileName;
    }
    const res = await update({
      id: dataInit?.id,
      body: {
        firstName: firstNameRef.current,
        lastName: lastNameRef.current,
        role,
        gender,
        image: uploadedFileName,
      },
    }).unwrap();
    if (res?.result) {
      message.success(res.message);
      handleClose();
    } else {
      message.error(res.message);
    }
  };

  const fields = [
    {
      name: "Firstname",
      icon: <FontAwesome6 name="user" size={14} color="grey" />,
      placeholder: "Enter firstname",
      valueRef: firstNameRef,
      inputRef: firstNameInputRef,
    },
    {
      name: "Lastname",
      icon: <FontAwesome6 name="user-circle" size={14} color="grey" />,
      placeholder: "Enter lastname",
      valueRef: lastNameRef,
      inputRef: lastNameInputRef,
    },
  ];

  const selects = [
    {
      value: role,
      setValue: setRole,
      isFocus: isFocusRole,
      setIsFocus: setIsFocusRole,
      data: roleData,
      label: "Role",
      isSearch: true,
      icon: (
        <FontAwesome6
          style={styles.icon}
          color={isFocusRole ? colors.text : "grey"}
          name="address-card"
          size={13}
        />
      ),
    },
    {
      value: gender,
      setValue: setGender,
      isFocus: isFocusGender,
      setIsFocus: setIsFocusGender,
      data: genderData,
      label: "Gender",
      isSearch: true,
      icon: (
        <FontAwesome6
          style={styles.icon}
          color={isFocusGender ? colors.text : "grey"}
          name="venus-mars"
          size={13}
        />
      ),
    },
  ];

  const imageSource = selectedImage
    ? { uri: selectedImage }
    : dataInit?.image
    ? {
        uri: `${REACT_BACKEND_URL}/uploads/images/user/${dataInit?.image}`,
      }
    : undefined;

  return (
    <CustomModal
      dataInit={dataInit}
      isOpen={isOpen}
      isLoading={isLoading}
      title="user"
      handleConfirm={handleConfirm}
      handleClose={handleClose}
    >
      <InputFields fields={fields} />
      <SelectFields selects={selects} />
      <View style={styles.avatarContainer}>
        <Text style={styles.changePhotoText}>Change profile photo</Text>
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
      </View>
    </CustomModal>
  );
};

const styles = StyleSheet.create({
  avatarContainer: {
    alignItems: "center",
  },
  avatarWrapper: {
    position: "relative",
  },
  avatar: {
    width: 105,
    height: 105,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  emptyAvatar: {
    width: 105,
    height: 105,
    borderRadius: 15,
    backgroundColor: "#242424",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.primary,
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
    fontSize: fontSize.xs + 1,
    fontWeight: "600",
    marginBottom: 10,
  },
  icon: {
    marginRight: 8.5,
    marginTop: 1.5,
  },
});

export default ModalUser;
