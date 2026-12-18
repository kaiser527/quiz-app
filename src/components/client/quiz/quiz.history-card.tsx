import { colors } from "@/constants/tokens";
import { IHistory } from "@/types/backend";
import { getDuration, getScoreColor, getScoreLabel } from "@/utils/mapping";
import { FontAwesome6 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface IProps {
  history: IHistory;
}

const HistoryCard = ({ history }: IProps) => {
  const router = useRouter();

  const isComplete = history.isComplete;
  const isWaitingForGrade = isComplete && history.score === null;
  const isScored = isComplete && history.score !== null;

  const formatDate = (date?: string | null) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.historyCard,
        !isComplete && styles.historyCardIncomplete,
        isWaitingForGrade && styles.historyCardWaiting,
        isScored && {
          borderColor: `${getScoreColor(history.score!)}50`,
        },
        pressed && styles.historyCardPressed,
      ]}
      onPress={() =>
        router.push({
          pathname: "/quiz/[id]",
          params: {
            id: history.quizId,
            historyId: history.id,
            expiresAt: history.expiresAt,
            isComplete: history.isComplete.toString(),
            score: history.score?.toString() ?? "0",
          },
        })
      }
    >
      {/* Header */}
      <View style={styles.cardTop}>
        <View
          style={[
            styles.quizIcon,
            !isComplete && styles.quizIconIncomplete,
            isWaitingForGrade && styles.quizIconWaiting,
            isScored && {
              backgroundColor: `${getScoreColor(history.score!)}12`,
              borderColor: `${getScoreColor(history.score!)}25`,
            },
          ]}
        >
          <FontAwesome6
            name={
              !isComplete
                ? "clock"
                : isWaitingForGrade
                ? "hourglass-half"
                : "book-open"
            }
            size={16}
            color={
              !isComplete
                ? "#faad14"
                : isWaitingForGrade
                ? "#f59e0b"
                : getScoreColor(history.score!)
            }
          />
        </View>

        <View style={styles.quizInfo}>
          <Text style={styles.quizTitle} numberOfLines={2}>
            {history.quizTitle}
          </Text>

          <Text style={styles.completedText}>
            Started {formatDate(history.startedAt)}
          </Text>
        </View>

        <View
          style={[
            styles.statusBadge,
            !isComplete && styles.statusIncomplete,
            isWaitingForGrade && styles.statusWaiting,
            isScored && {
              backgroundColor: `${getScoreColor(history.score!)}12`,
            },
          ]}
        >
          <FontAwesome6
            name={
              !isComplete
                ? "clock"
                : isWaitingForGrade
                ? "hourglass-half"
                : "circle-check"
            }
            size={10}
            color={
              !isComplete
                ? "#faad14"
                : isWaitingForGrade
                ? "#f59e0b"
                : getScoreColor(history.score!)
            }
          />

          <Text
            style={[
              styles.statusText,
              {
                color: !isComplete
                  ? "#faad14"
                  : isWaitingForGrade
                  ? "#f59e0b"
                  : getScoreColor(history.score!),
              },
            ]}
          >
            {!isComplete
              ? "In progress"
              : isWaitingForGrade
              ? "Waiting for grade"
              : "Completed"}
          </Text>
        </View>
      </View>

      {/* Result */}
      <View style={styles.scoreSection}>
        {isScored ? (
          <View>
            <Text
              style={[styles.score, { color: getScoreColor(history.score!) }]}
            >
              {Math.round(history.score!)}%
            </Text>

            <Text
              style={[
                styles.scoreLabel,
                { color: getScoreColor(history.score!) },
              ]}
            >
              {getScoreLabel(history.score!)}
            </Text>
          </View>
        ) : isWaitingForGrade ? (
          <View style={styles.waitingResult}>
            <Text style={styles.waitingTitle}>Awaiting grade</Text>

            <Text style={styles.waitingSubtitle}>
              Your essay answers are being reviewed by staff.
            </Text>
          </View>
        ) : (
          <View>
            <Text style={styles.incompleteTitle}>Not completed</Text>

            <Text style={styles.incompleteSubtitle}>
              Expires {formatDate(history.expiresAt)}
            </Text>
          </View>
        )}

        {!isComplete && (
          <View style={styles.resumeButton}>
            <Text style={styles.resumeButtonText}>Resume</Text>

            <FontAwesome6 name="arrow-right" size={10} color={colors.primary} />
          </View>
        )}

        {isWaitingForGrade && (
          <View style={styles.waitingBadge}>
            <FontAwesome6 name="hourglass-half" size={10} color="#f59e0b" />

            <Text style={styles.waitingBadgeText}>Staff review</Text>
          </View>
        )}
      </View>

      <View style={styles.divider} />

      {/* Meta */}
      <View style={styles.cardBottom}>
        <View style={styles.metaItem}>
          <FontAwesome6 name="stopwatch" size={11} color="#777" />

          <Text style={styles.metaText}>
            {isComplete
              ? getDuration(history.startedAt, history.submittedAt)
              : "In progress"}
          </Text>
        </View>

        {isComplete && (
          <View style={styles.metaItem}>
            <FontAwesome6 name="calendar" size={11} color="#777" />

            <Text style={styles.metaText}>
              {formatDate(history.submittedAt)}
            </Text>
          </View>
        )}

        {isComplete && (
          <View style={styles.viewAttempt}>
            <Text style={styles.viewAttemptText}>View</Text>

            <FontAwesome6 name="arrow-right" size={10} color={colors.primary} />
          </View>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  historyCard: {
    backgroundColor: "#181818",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#292929",
    padding: 15,
    marginBottom: 12,
  },

  historyCardIncomplete: {
    borderColor: "#3a3020",
  },

  historyCardWaiting: {
    borderColor: "#3a321f",
  },

  historyCardPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.9,
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  quizIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: `${colors.primary}12`,
    borderWidth: 1,
    borderColor: `${colors.primary}25`,
    alignItems: "center",
    justifyContent: "center",
  },

  quizIconIncomplete: {
    backgroundColor: "#faad1412",
    borderColor: "#faad1425",
  },

  quizIconWaiting: {
    backgroundColor: "#f59e0b12",
    borderColor: "#f59e0b25",
  },

  quizInfo: {
    flex: 1,
    marginLeft: 12,
    marginRight: 10,
  },

  quizTitle: {
    color: "#f5f5f5",
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 19,
  },

  completedText: {
    color: "#666",
    fontSize: 10,
    marginTop: 3,
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
  },

  statusCompleted: {
    backgroundColor: "#52c41a12",
  },

  statusIncomplete: {
    backgroundColor: "#faad1412",
  },

  statusWaiting: {
    backgroundColor: "#f59e0b12",
  },

  statusText: {
    fontSize: 9,
    fontWeight: "700",
  },

  scoreSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
  },

  score: {
    fontSize: 26,
    fontWeight: "900",
  },

  scoreLabel: {
    fontSize: 10,
    fontWeight: "700",
    marginTop: 1,
  },

  waitingResult: {
    flex: 1,
    paddingRight: 12,
  },

  waitingTitle: {
    color: "#f59e0b",
    fontSize: 17,
    fontWeight: "800",
  },

  waitingSubtitle: {
    color: "#777",
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },

  incompleteTitle: {
    color: "#ddd",
    fontSize: 17,
    fontWeight: "800",
  },

  incompleteSubtitle: {
    color: "#666",
    fontSize: 10,
    marginTop: 4,
  },

  resumeButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 9,
    backgroundColor: `${colors.primary}15`,
    borderWidth: 1,
    borderColor: `${colors.primary}30`,
  },

  resumeButtonText: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: "800",
  },

  waitingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 9,
    backgroundColor: "#f59e0b12",
    borderWidth: 1,
    borderColor: "#f59e0b25",
  },

  waitingBadgeText: {
    color: "#f59e0b",
    fontSize: 10,
    fontWeight: "800",
  },

  divider: {
    height: 1,
    backgroundColor: "#292929",
    marginVertical: 14,
  },

  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
  },

  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginRight: 14,
  },

  metaText: {
    color: "#777",
    fontSize: 10,
    fontWeight: "600",
  },

  viewAttempt: {
    marginLeft: "auto",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  viewAttemptText: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: "700",
  },
});

export default HistoryCard;
