import { colors } from "@/constants/tokens";
import { REACT_BACKEND_URL } from "@/constants/utils";
import { IContent, IQuestion } from "@/types/backend";
import { FontAwesome6 } from "@expo/vector-icons";
import type { ElementRef } from "react";
import { useEffect, useRef, useState } from "react";
import {
  Image,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableNativeFeedback,
  View,
} from "react-native";
import QuestionAudioPlayer from "./question.audio-player";

interface IProps {
  content: IContent;
  question: IQuestion;
  questionNumber: number;
}

const QuestionContent = ({ content, question, questionNumber }: IProps) => {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [textLines, setTextLines] = useState<{ text: string; y: number }[]>([]);

  const passageScrollRef = useRef<ElementRef<typeof ScrollView>>(null);

  const escapeRegExp = (value: string) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const searchTerm = searchKeyword.trim();

  const firstMatchIndex = searchTerm
    ? content?.passage
        ?.toLocaleLowerCase()
        .indexOf(searchTerm.toLocaleLowerCase())
    : -1;

  const matchCount =
    searchTerm && content.passage
      ? content.passage.match(new RegExp(escapeRegExp(searchTerm), "gi"))
          ?.length ?? 0
      : 0;

  const highlightedPassage = () => {
    if (!searchTerm || firstMatchIndex === -1) {
      return content.passage;
    }

    const parts = content?.passage?.split(
      new RegExp(`(${escapeRegExp(searchTerm)})`, "gi")
    );

    return parts?.map((part, index) =>
      part.toLocaleLowerCase() === searchTerm.toLocaleLowerCase() ? (
        <Text key={index} style={styles.searchHighlight}>
          {part}
        </Text>
      ) : (
        part
      )
    );
  };

  useEffect(() => {
    if (!searchTerm || firstMatchIndex === -1 || !textLines.length) {
      return;
    }

    let characterCount = 0;

    const targetLine = textLines.find((line) => {
      const lineStart = characterCount;
      characterCount += line.text.length;

      return (
        (firstMatchIndex ?? 0) >= lineStart &&
        (firstMatchIndex ?? 0) < characterCount
      );
    });

    if (targetLine) {
      passageScrollRef.current?.scrollTo({
        y: Math.max(0, targetLine.y - 12),
        animated: true,
      });
    }
  }, [searchTerm, firstMatchIndex, textLines]);

  const imageUri = content.image
    ? `${REACT_BACKEND_URL}/uploads/images/content/${content.image}`
    : null;

  const audioUri = content.audioUrl
    ? `${REACT_BACKEND_URL}/uploads/audio/content/${content.audioUrl}`
    : null;

  return (
    <>
      <View style={styles.contentHeader}>
        <View style={styles.questionBadge}>
          <Text style={styles.questionBadgeText}>
            QUESTION {questionNumber}
          </Text>
        </View>

        <Text style={styles.questionType}>
          {question.type === "MultipleChoice"
            ? "Multiple choice"
            : question.type === "TrueFalse"
            ? "True / False"
            : "Written answer"}
        </Text>
      </View>

      {!!content.instruction && (
        <View style={styles.instructionBox}>
          <View style={{ marginTop: 2 }}>
            <FontAwesome6 name="circle-info" size={14} color={colors.primary} />
          </View>

          <Text style={styles.instructionText}>{content.instruction}</Text>
        </View>
      )}

      {!!content.passage && (
        <TouchableNativeFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={styles.passageCard}>
            <View style={styles.passageHeader}>
              <FontAwesome6
                name="book-open"
                size={13}
                color={colors.textMuted}
              />
              <Text style={styles.passageLabel}>PASSAGE</Text>
            </View>

            <View style={styles.searchContainer}>
              <FontAwesome6
                name="magnifying-glass"
                size={14}
                color={colors.textMuted}
              />

              <TextInput
                value={searchKeyword}
                onChangeText={setSearchKeyword}
                placeholder="Search keyword in passage..."
                placeholderTextColor="#666"
                style={styles.searchInput}
                returnKeyType="search"
                autoCapitalize="none"
                autoCorrect={false}
              />

              {!!searchKeyword && (
                <Pressable onPress={() => setSearchKeyword("")} hitSlop={8}>
                  <FontAwesome6
                    name="xmark"
                    size={14}
                    color={colors.textMuted}
                  />
                </Pressable>
              )}
            </View>

            {!!searchTerm && (
              <Text style={styles.searchResult}>
                {firstMatchIndex === -1
                  ? "No matches found"
                  : `${matchCount} ${
                      matchCount === 1 ? "match" : "matches"
                    } found`}
              </Text>
            )}

            <ScrollView
              ref={passageScrollRef}
              style={styles.passageScroll}
              nestedScrollEnabled
              showsVerticalScrollIndicator
              keyboardShouldPersistTaps="handled"
            >
              <Text
                style={styles.passageText}
                onTextLayout={(event) => {
                  setTextLines(
                    event.nativeEvent.lines.map((line) => ({
                      text: line.text,
                      y: line.y,
                    }))
                  );
                }}
              >
                {highlightedPassage()}
              </Text>
            </ScrollView>
          </View>
        </TouchableNativeFeedback>
      )}

      {imageUri && (
        <Image
          source={{ uri: imageUri }}
          style={styles.contentImage}
          resizeMode="cover"
        />
      )}

      {audioUri && <QuestionAudioPlayer uri={audioUri} />}

      <View style={styles.questionSection}>
        <Text style={styles.questionText}>{question.text}</Text>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  contentHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  searchContainer: {
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
    backgroundColor: "#151515",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 10,
  },

  searchInput: {
    flex: 1,
    paddingVertical: 9,
    color: colors.text,
    fontSize: 13,
  },

  searchResult: {
    color: colors.textMuted,
    fontSize: 11,
    marginBottom: 10,
  },

  searchHighlight: {
    backgroundColor: "#facc15",
    color: "#111",
    fontWeight: "800",
  },

  questionBadge: {
    backgroundColor: "rgba(252,60,68,0.1)",
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },

  questionBadgeText: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.6,
  },

  questionType: {
    color: colors.textMuted,
    fontSize: 12,
  },

  instructionBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    backgroundColor: "#101010",
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },

  instructionText: {
    flex: 1,
    color: "#d4d4d4",
    fontSize: 13,
    lineHeight: 20,
  },

  passageCard: {
    backgroundColor: "#0d0d0d",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
    padding: 16,
    marginBottom: 18,
  },

  passageHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },

  passageLabel: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.8,
  },

  passageScroll: {
    maxHeight: 360,
  },

  passageText: {
    color: "#ddd",
    fontSize: 14,
    lineHeight: 23,
  },

  contentImage: {
    width: "100%",
    height: 210,
    borderRadius: 16,
    marginBottom: 20,
    backgroundColor: "#111",
  },

  questionSection: {
    marginBottom: 22,
  },

  questionText: {
    color: colors.text,
    fontSize: 21,
    lineHeight: 30,
    fontWeight: "700",
  },
});

export default QuestionContent;
