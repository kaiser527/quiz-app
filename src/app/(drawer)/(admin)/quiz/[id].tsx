import ContentCard from "@/components/admin/card/card.quiz-content";
import { message } from "@/components/share/message-provider";
import BackToPreviousIcon from "@/components/share/previous";
import { colors } from "@/constants/tokens";
import { EMPTY_GUID } from "@/constants/utils";
import {
  useFetchQuizContentsQuery,
  useUpsertQuizContentMutation,
} from "@/redux/api/quizContentApi";
import { IContent } from "@/types/backend";
import { createEmptyContent } from "@/utils/quiz-content";
import { FontAwesome6 } from "@expo/vector-icons";
import { skipToken } from "@reduxjs/toolkit/query";
import * as DocumentPicker from "expo-document-picker";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const UpsertQuizContentScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [upsert, { isLoading: isUpserting }] = useUpsertQuizContentMutation();

  const { data, isLoading } = useFetchQuizContentsQuery(id || skipToken);

  const [editableContents, setEditableContents] = useState<IContent[]>([]);

  useEffect(() => {
    if (data?.result) {
      setEditableContents(data?.result ?? []);
    }
  }, [data]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  const validateContents = (editableContents: IContent[]) => {
    for (let i = 0; i < editableContents.length; i++) {
      const content = editableContents[i];

      if (!content.instruction.trim()) {
        message.warning(`Content ${i + 1}: instruction is required`);
        return;
      }

      if (content.questions.length === 0) {
        message.warning(`Content ${i + 1}: you must add at least 1 question`);
        return;
      }

      for (let j = 0; j < content.questions.length; j++) {
        const question = content.questions[j];

        if (!question.text.trim()) {
          message.warning(
            `Content ${i + 1}, Question ${j + 1}: question text is required`
          );
          return;
        }

        if (question.type === "Essay") {
          continue;
        }

        if (question.answers.length < 2) {
          message.warning(
            `Content ${i + 1}, Question ${
              j + 1
            }: at least 2 answers are required`
          );
          return;
        }

        if (!question.answers.some((answer) => answer.isCorrect)) {
          message.warning(
            `Content ${i + 1}, Question ${
              j + 1
            }: select at least 1 correct answer`
          );
          return;
        }

        for (let k = 0; k < question.answers.length; k++) {
          if (!question.answers[k].text.trim()) {
            message.warning(
              `Content ${i + 1}, Question ${j + 1}, Answer ${
                k + 1
              }: answer text is required`
            );
            return;
          }
        }
      }
    }
  };

  const handleSave = async () => {
    if (editableContents.length === 0) {
      message.warning("You must create at least 1 content");
      return;
    }

    validateContents(editableContents);

    const res = await upsert({
      quizId: id,
      contents: editableContents,
    }).unwrap();

    if (res?.result) {
      message.success(res.message);
    } else {
      message.error(res?.message ?? "Error occured");
    }
  };

  const handleImportJson = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/json",
        copyToCacheDirectory: true,
      });

      if (result.canceled) {
        return;
      }

      const file = result.assets[0];

      if (!file.uri) {
        message.error("Could not read the selected file");
        return;
      }

      const response = await fetch(file.uri);
      const text = await response.text();

      let parsed: unknown;

      try {
        parsed = JSON.parse(text);
      } catch {
        message.error("Invalid JSON file");
        return;
      }

      if (!Array.isArray(parsed)) {
        message.error("JSON must contain an array of contents");
        return;
      }

      if (parsed.length === 0) {
        message.warning("JSON file contains no content");
        return;
      }

      const contents: IContent[] = (parsed as IContent[]).map((content) => ({
        ...content,
        id: EMPTY_GUID,
        questions: content.questions.map((question) => ({
          ...question,
          id: EMPTY_GUID,
          answers: question.answers.map((answer) => ({
            ...answer,
            id: EMPTY_GUID,
          })),
        })),
      }));

      validateContents(contents);

      setEditableContents(contents);

      message.success(`Imported ${contents.length} content(s)`);
    } catch (error) {
      console.error("Import JSON error:", error);
      message.error("Failed to import JSON file");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BackToPreviousIcon />
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Quiz Content</Text>
          <Text style={styles.headerSubtitle}>
            {editableContents.length} content
            {editableContents.length !== 1 ? "s" : ""}
          </Text>
        </View>
      </View>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          {editableContents.map((content, contentIndex) => (
            <ContentCard
              key={
                content.id && content.id !== EMPTY_GUID
                  ? content.id
                  : `content-${contentIndex}`
              }
              content={content}
              contentIndex={contentIndex}
              onChange={(updatedContent) => {
                setEditableContents((prev) =>
                  prev.map((item, index) =>
                    index === contentIndex ? updatedContent : item
                  )
                );
              }}
              onDelete={() => {
                setEditableContents((prev) =>
                  prev.filter((_, index) => index !== contentIndex)
                );
              }}
            />
          ))}
          <TouchableOpacity
            style={styles.importButton}
            activeOpacity={0.8}
            onPress={handleImportJson}
          >
            <FontAwesome6 name="file-import" size={14} color="#aaa" />
            <Text style={styles.importButtonText}>Import JSON</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.addContentButton}
            activeOpacity={0.8}
            onPress={() => {
              setEditableContents((prev) => [...prev, createEmptyContent()]);
            }}
          >
            <FontAwesome6 name="plus" size={14} color={colors.primary} />
            <Text style={styles.addContentText}>Add content</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.saveButton,
              isUpserting && styles.saveButtonDisabled,
            ]}
            disabled={isUpserting}
            activeOpacity={0.8}
            onPress={handleSave}
          >
            {isUpserting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <FontAwesome6 name="floppy-disk" size={15} color="#fff" />
                <Text style={styles.saveButtonText}>Save Changes</Text>
              </>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101010",
  },

  importButton: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "#383838",
    borderRadius: 10,
    backgroundColor: "#181818",
    marginBottom: 10,
  },

  importButtonText: {
    color: "#aaa",
    fontSize: 14,
    fontWeight: "600",
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: "#101010",
    alignItems: "center",
    justifyContent: "center",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#292929",
  },

  headerTitleContainer: {
    marginLeft: 12,
  },

  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },

  headerSubtitle: {
    color: "#777",
    fontSize: 12,
    marginTop: 2,
  },

  content: {
    padding: 16,
    paddingBottom: 40,
  },

  contentCard: {
    backgroundColor: "#181818",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#292929",
  },

  addContentButton: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 10,
    borderStyle: "dashed",
    marginBottom: 14,
  },

  addContentText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "600",
  },

  saveButton: {
    height: 50,
    borderRadius: 10,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  saveButtonDisabled: {
    opacity: 0.6,
  },

  saveButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
});

export default UpsertQuizContentScreen;
