import { colors } from "@/constants/tokens";
import { REACT_BACKEND_URL } from "@/constants/utils";
import { IHistory } from "@/types/backend";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import dayjs from "dayjs";
import { Href, router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

interface IProps {
  history: IHistory;
}

const GradeHistoryCard = ({ history }: IProps) => {
  const handleOpenHistory = () => {
    router.push(`/grade/${history.id}` as Href);
  };

  return (
    <Pressable
      onPress={handleOpenHistory}
      style={({ pressed }) => [
        styles.historyCard,
        pressed && styles.historyCardPressed,
      ]}
    >
      <View style={styles.cardTopRow}>
        <View style={styles.quizIcon}>
          <FontAwesome6 name="file-pen" size={17} color={colors.primary} />
        </View>

        <View style={styles.cardMain}>
          <Text style={styles.quizTitle} numberOfLines={2}>
            {history.quizTitle}
          </Text>

          <Text style={styles.historyId}>
            Submission #{history.id.slice(0, 8)}
          </Text>
        </View>

        <View style={styles.arrowButton}>
          <FontAwesome6 name="chevron-right" size={13} color="#888" />
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.cardMeta}>
        <View style={styles.metaItem}>
          <FontAwesome6 name="clock" size={13} color="#888" />

          <Text style={styles.metaText}>
            Submitted{" "}
            {history.submittedAt
              ? dayjs(history.submittedAt).format("MMM D, YYYY · h:mm A")
              : "—"}
          </Text>
        </View>
        {history.essayCount && (
          <View style={styles.metaItem}>
            <FontAwesome6 name="file-lines" size={13} color="#888" />

            <Text style={styles.metaText}>
              {history.essayCount} essay{history.essayCount === 1 ? "" : "s"}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.cardBottomRow}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            {history.user?.image ? (
              <Image
                source={{
                  uri: `${REACT_BACKEND_URL}/uploads/images/user/${history.user.image}`,
                }}
                style={styles.avatarImage}
              />
            ) : (
              <FontAwesome6 name="user" size={12} color="#777" />
            )}
          </View>

          <View style={styles.userDetails}>
            <Text style={styles.userName} numberOfLines={1}>
              {history.user?.email ?? "Unknown user"}
            </Text>

            <View style={styles.waitingStatus}>
              <View style={styles.statusDot} />
              <Text style={styles.waitingStatusText}>Waiting for grading</Text>
            </View>
          </View>
        </View>

        <Text style={styles.gradeAction}>Grade now</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  historyCard: {
    backgroundColor: "#181818",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#292929",
    padding: 15,
    marginBottom: 12,
  },

  historyCardPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },

  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#252525",
    borderWidth: 1,
    borderColor: "#333",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    marginRight: 9,
  },

  avatarImage: {
    width: "100%",
    height: "100%",
  },

  userDetails: {
    flex: 1,
  },

  userName: {
    color: "#aaa",
    fontSize: 11,
    fontWeight: "600",
    marginBottom: 3,
  },

  quizIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: `${colors.primary}12`,
    borderWidth: 1,
    borderColor: `${colors.primary}22`,
    marginRight: 12,
  },

  cardMain: {
    flex: 1,
    paddingRight: 8,
  },

  quizTitle: {
    color: "#fff",
    fontSize: 15,
    lineHeight: 21,
    fontWeight: "700",
  },

  historyId: {
    color: "#666",
    fontSize: 11,
    marginTop: 3,
  },

  arrowButton: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#222",
  },

  divider: {
    height: 1,
    backgroundColor: "#292929",
    marginVertical: 14,
  },

  cardMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },

  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  metaText: {
    color: "#888",
    fontSize: 11,
    marginLeft: 7,
    flexShrink: 1,
  },

  cardBottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 14,
  },

  waitingStatus: {
    flexDirection: "row",
    alignItems: "center",
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#f59e0b",
    marginRight: 7,
  },

  waitingStatusText: {
    color: "#f59e0b",
    fontSize: 12,
    fontWeight: "600",
  },

  gradeAction: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "700",
  },
});

export default GradeHistoryCard;
