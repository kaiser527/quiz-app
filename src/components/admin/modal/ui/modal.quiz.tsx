import { message } from "@/components/share/message-provider";
import { colors, fontSize } from "@/constants/tokens";
import { REACT_BACKEND_URL } from "@/constants/utils";
import { useUploadSingleFileMutation } from "@/redux/api/fileApi";
import {
  useCreateQuizMutation,
  useUpdateQuizMutation,
} from "@/redux/api/quizApi";
import { IQuiz, IRNFile } from "@/types/backend";
import { inputValidator, selectValidator } from "@/utils/validator";
import { FontAwesome6 } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import type { ElementRef } from "react";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import CustomModal from "../parts/modal.custom";
import InputFields from "../parts/modal.input";
import SelectFields from "../parts/modal.select";

interface IProps {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
  dataInit?: IQuiz | null;
  setDataInit?: (v: IQuiz | null) => void;
}

const typeData = [
  { label: "Reading", value: "Reading" },
  { label: "Writing", value: "Writing" },
  { label: "Listening", value: "Listening" },
  { label: "Grammar", value: "Grammar" },
  { label: "Mixed", value: "Mixed" },
];

const difficultyData = [
  { label: "Easy", value: "Easy" },
  { label: "Medium", value: "Medium" },
  { label: "Hard", value: "Hard" },
];

const ModalQuiz = (props: IProps) => {
  const { isOpen, setIsOpen, dataInit, setDataInit } = props;

  const [upload] = useUploadSingleFileMutation();
  const [update, { isLoading: isLoadingUpdate }] = useUpdateQuizMutation();
  const [create, { isLoading: isLoadingCreate }] = useCreateQuizMutation();
  const isLoading = isLoadingUpdate || isLoadingCreate;

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [type, setType] = useState(dataInit?.type ?? "");
  const [difficulty, setDifficulty] = useState(dataInit?.difficulty ?? "");
  const [isFocusType, setIsFocusType] = useState(false);
  const [isFocusDifficulty, setIsFocusDifficulty] = useState(false);

  const titleRef = useRef(dataInit?.title ?? "");
  const timeRef = useRef(dataInit?.timeSeconds.toString() ?? "");
  const titleInputRef = useRef<ElementRef<typeof TextInput>>(null);
  const timeInputRef = useRef<ElementRef<typeof TextInput>>(null);
  useEffect(() => {
    if (dataInit?.id) {
      setType(dataInit.type);
      setDifficulty(dataInit.difficulty);
      setSelectedImage(null);
      titleRef.current = dataInit.title ?? "";
      timeRef.current = dataInit.timeSeconds.toString() ?? "";
      titleInputRef.current?.setNativeProps({ text: dataInit.title });
      timeInputRef.current?.setNativeProps({
        text: dataInit.timeSeconds.toString(),
      });
    }
  }, [dataInit]);

  const handleClose = () => {
    setDataInit && setDataInit(null);
    setSelectedImage(null);
    setIsOpen(false);
    timeRef.current = "";
    titleRef.current = "";
    timeInputRef.current?.clear();
    titleInputRef.current?.clear();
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
      aspect: [16, 9],
      quality: 0.8,
    });
    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const handleConfirm = async () => {
    const validateInputFields = [
      { ref: titleRef, name: "title" },
      { ref: timeRef, name: "time" },
    ];
    const validateSelectFields = [
      { label: "difficulty", value: difficulty },
      { label: "type", value: type },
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
    const time = timeRef.current.trim();
    if (!/^\d+$/.test(time)) {
      message.warning("Time must be a number");
      return;
    }
    const timeSeconds = Number(time);
    if (timeSeconds <= 0) {
      message.warning("Time must be greater than 0");
      return;
    }
    let uploadedFileName = dataInit?.image;
    if (selectedImage) {
      const file: IRNFile = {
        uri: selectedImage,
        name: `quiz.jpg`,
        type: "image/jpeg",
      };
      const uploadResponse = await upload({
        file,
        folder_type: "quiz",
      }).unwrap();
      if (!uploadResponse?.result?.fileName) {
        message.error("Failed to upload quiz image");
        return;
      }
      uploadedFileName = uploadResponse.result.fileName;
    }
    const payload = {
      title: titleRef.current,
      timeSeconds: +timeRef.current,
      image: uploadedFileName ?? "empty.jpg",
      type: type as "Reading" | "Mixed" | "Writing" | "Listening",
      difficulty: difficulty as "Easy" | "Hard" | "Medium",
    };
    const res = dataInit?.id
      ? await update({ id: dataInit?.id as string, body: payload }).unwrap()
      : await create(payload).unwrap();
    if (res?.result) {
      message.success(res.message);
      handleClose();
    } else {
      message.error(res.message);
    }
  };

  const fields = [
    {
      name: "Quiz tile",
      icon: <FontAwesome6 name="book" size={14} color="grey" />,
      placeholder: "Enter title",
      valueRef: titleRef,
      inputRef: titleInputRef,
    },
    {
      name: "Quiz duration",
      icon: <FontAwesome6 name="clock" size={14} color="grey" />,
      placeholder: "Enter quiz duration",
      valueRef: timeRef,
      inputRef: timeInputRef,
    },
  ];

  const selects = [
    {
      value: type,
      setValue: setType,
      isFocus: isFocusType,
      setIsFocus: setIsFocusType,
      data: typeData,
      label: "Type",
      isSearch: true,
      icon: (
        <FontAwesome6
          style={styles.icon}
          color={isFocusType ? colors.text : "grey"}
          name="address-card"
          size={13}
        />
      ),
    },
    {
      value: difficulty,
      setValue: setDifficulty,
      isFocus: isFocusDifficulty,
      setIsFocus: setIsFocusDifficulty,
      data: difficultyData,
      label: "Difficulty",
      isSearch: true,
      icon: (
        <FontAwesome6
          style={styles.icon}
          color={isFocusDifficulty ? colors.text : "grey"}
          name="gauge-high"
          size={13}
        />
      ),
    },
  ];

  const imageSource = selectedImage
    ? { uri: selectedImage }
    : dataInit?.image
    ? {
        uri: `${REACT_BACKEND_URL}/uploads/images/quiz/${dataInit?.image}`,
      }
    : undefined;

  return (
    <CustomModal
      dataInit={dataInit}
      isOpen={isOpen}
      isLoading={isLoading}
      title="quiz"
      handleConfirm={handleConfirm}
      handleClose={handleClose}
    >
      <View style={styles.imageSection}>
        <Text style={styles.imageLabel}>Quiz Image</Text>
        <TouchableOpacity
          style={styles.imagePicker}
          activeOpacity={0.8}
          onPress={pickImage}
        >
          {imageSource ? (
            <Image source={imageSource} style={styles.quizImage} />
          ) : (
            <View style={styles.emptyImage}>
              <FontAwesome6 name="image" size={28} color="#666" />
              <Text style={styles.emptyImageText}>Select image</Text>
            </View>
          )}
          <View style={styles.cameraButton}>
            <FontAwesome6 name="camera" size={14} color={colors.text} />
          </View>
        </TouchableOpacity>
        <Text style={styles.imageHint}>Recommended: 16:9 image</Text>
      </View>
      <InputFields fields={fields} />
      <SelectFields selects={selects} />
    </CustomModal>
  );
};

const styles = StyleSheet.create({
  imageSection: {
    marginBottom: 14,
  },
  imageLabel: {
    color: colors.text,
    fontSize: fontSize.sm,
    fontWeight: "600",
    marginBottom: 8,
  },
  imagePicker: {
    width: "100%",
    height: 100,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#3a3a3a",
    backgroundColor: "#242424",
    overflow: "hidden",
    position: "relative",
  },
  quizImage: {
    width: "100%",
    height: "100%",
  },
  emptyImage: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  emptyImageText: {
    color: "#777",
    fontSize: fontSize.xs,
  },
  cameraButton: {
    position: "absolute",
    right: 10,
    bottom: 10,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#141414",
  },
  imageHint: {
    color: "#777",
    fontSize: fontSize.xs,
    marginTop: 5,
  },
  icon: {
    marginRight: 8.5,
    marginTop: 1.5,
  },
});

export default ModalQuiz;
