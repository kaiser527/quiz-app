import { colors } from "@/constants/tokens";
import { FontAwesome6 } from "@expo/vector-icons";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface IProps {
  currentQuestionIndex: number;
  totalQuestions: number;
  onPrevious: () => void;
  onNext: () => void;
  onSubmit: () => void;
  disabled?: boolean;
  isLoading: boolean;
}

const QuestionFooter = ({
  currentQuestionIndex,
  totalQuestions,
  onPrevious,
  onNext,
  onSubmit,
  disabled = false,
  isLoading,
}: IProps) => {
  const isFirst = currentQuestionIndex === 0;
  const isLast = currentQuestionIndex === totalQuestions - 1;

  return (
    <View style={styles.footer}>
      <Pressable
        onPress={onPrevious}
        disabled={isFirst || isLoading}
        style={[
          styles.footerButton,
          (isFirst || isLoading) && styles.footerButtonDisabled,
        ]}
      >
        <FontAwesome6
          name="arrow-left"
          size={13}
          color={isFirst ? "#555" : colors.text}
        />

        <Text
          style={[
            styles.footerButtonText,
            isFirst && styles.footerButtonTextDisabled,
          ]}
        >
          Previous
        </Text>
      </Pressable>

      <Text style={styles.progressText}>
        {currentQuestionIndex + 1} / {totalQuestions}
      </Text>

      {isLast ? (
        <Pressable
          disabled={disabled || isLoading}
          onPress={onSubmit}
          style={({ pressed }) => [
            styles.footerButton,
            styles.submitButton,
            (disabled || isLoading) && styles.submitButtonDisabled,
            pressed && !isLoading && !disabled && styles.submitButtonPressed,
          ]}
        >
          {isLoading ? (
            <>
              <ActivityIndicator size="small" color="#fff" />
              <Text style={styles.submitButtonText}>Submitting...</Text>
            </>
          ) : (
            <>
              <FontAwesome6 name="paper-plane" size={13} color="#fff" />
              <Text style={styles.submitButtonText}>Submit</Text>
            </>
          )}
        </Pressable>
      ) : (
        <Pressable
          disabled={isLoading}
          onPress={onNext}
          style={({ pressed }) => [
            styles.footerButton,
            styles.nextButton,
            pressed && styles.nextButtonPressed,
          ]}
        >
          <Text style={styles.footerButtonText}>Next</Text>
          <FontAwesome6 name="arrow-right" size={13} color="#fff" />
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 100,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.07)",
    backgroundColor: "#050505",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  footerButton: {
    height: 44,
    paddingHorizontal: 14,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#151515",
  },

  nextButton: {
    backgroundColor: colors.primary,
  },

  submitButton: {
    minWidth: 110,
    justifyContent: "center",
    backgroundColor: colors.primary,
    borderWidth: 1,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },

  submitButtonDisabled: {
    opacity: 0.6,
  },

  footerButtonDisabled: {
    backgroundColor: "#0d0d0d",
  },

  footerButtonText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "700",
  },

  footerButtonTextDisabled: {
    color: "#555",
  },

  submitButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "800",
  },

  nextButtonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },

  submitButtonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },

  progressText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: "600",
  },
});

export default QuestionFooter;
