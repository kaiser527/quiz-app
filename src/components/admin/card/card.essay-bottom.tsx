import { colors } from "@/constants/tokens";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface IProps {
  allGraded: boolean;
  gradedCount: number;
  length: number;
  isSubmitting: boolean;
  handleSubmit: () => void;
}

const EssayBottomCard = ({
  allGraded,
  gradedCount,
  length,
  isSubmitting,
  handleSubmit,
}: IProps) => {
  return (
    <SafeAreaView style={styles.bottomBar}>
      <View style={styles.bottomInfo}>
        <Text style={styles.bottomTitle}>
          {allGraded ? "Ready to submit" : `${length - gradedCount} remaining`}
        </Text>
        <Text style={styles.bottomSubtitle}>
          {allGraded
            ? "All essays have been graded"
            : "Grade every essay before submitting"}
        </Text>
      </View>
      <Pressable
        onPress={handleSubmit}
        disabled={!allGraded || isSubmitting}
        style={({ pressed }) => [
          styles.submitButton,
          !allGraded && styles.submitButtonDisabled,
          pressed && allGraded && !isSubmitting && styles.submitButtonPressed,
        ]}
      >
        {isSubmitting ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <>
            <Text style={styles.submitButtonText}>Submit Grades</Text>

            <FontAwesome6 name="check" size={14} color="#fff" />
          </>
        )}
      </Pressable>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  bottomBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#151515",
    borderTopWidth: 1,
    borderTopColor: "#292929",
    paddingHorizontal: 16,
    paddingTop: -12,
    paddingBottom: Platform.OS === "ios" ? 28 : 14,
    flexDirection: "row",
    alignItems: "center",
  },

  bottomInfo: {
    flex: 1,
  },

  bottomTitle: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },

  bottomSubtitle: {
    color: "#777",
    fontSize: 10,
    marginTop: 3,
  },

  submitButton: {
    height: 46,
    paddingHorizontal: 17,
    borderRadius: 13,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  submitButtonDisabled: {
    backgroundColor: "#292929",
    opacity: 0.7,
  },

  submitButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },

  submitButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
});

export default EssayBottomCard;
