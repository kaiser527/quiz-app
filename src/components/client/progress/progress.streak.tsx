import { IStreak } from "@/types/backend";
import { Ionicons } from "@expo/vector-icons";
import dayjs from "dayjs";
import { StyleSheet, Text, View } from "react-native";

const StreakCard = ({ streak }: { streak: IStreak }) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View>
          <View style={styles.sectionTitleRow}>
            <Ionicons
              name="flame"
              size={17}
              color="#f59e0b"
              style={styles.fire}
            />
            <Text style={styles.cardTitle}>Learning streak</Text>
          </View>

          <View style={styles.streakNumberRow}>
            <Text style={styles.streakNumber}>{streak.currentStreak}</Text>

            <Text style={styles.streakDays}>days</Text>
          </View>

          <Text style={styles.mutedText}>
            {streak.currentStreak > 0
              ? "Keep it going!"
              : "Start your learning streak today!"}
          </Text>
        </View>

        <View style={styles.streakIcon}>
          <Ionicons name="flame" size={22} color="#f59e0b" />
        </View>
      </View>

      <View style={styles.week}>
        {streak.week.map((day) => {
          const dayLabel = dayjs(day.date).format("dd").charAt(0);

          return (
            <View key={day.date} style={styles.weekDay}>
              <View
                style={[styles.dayDot, day.completed && styles.dayDotCompleted]}
              >
                {day.completed && (
                  <Ionicons name="checkmark" size={11} color="#fff" />
                )}
              </View>

              <Text style={styles.dayLabel}>{dayLabel}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#181818",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#292929",
    padding: 17,
    marginBottom: 20,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  fire: {
    fontSize: 17,
    marginRight: 7,
  },

  cardTitle: {
    color: "#ddd",
    fontSize: 13,
    fontWeight: "700",
  },

  streakNumberRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: 6,
  },

  streakNumber: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "900",
  },

  streakDays: {
    color: "#888",
    fontSize: 13,
    fontWeight: "600",
    marginLeft: 5,
  },

  mutedText: {
    color: "#666",
    fontSize: 10,
    marginTop: 2,
  },

  streakIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f59e0b12",
    borderWidth: 1,
    borderColor: "#f59e0b25",
  },

  week: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  weekDay: {
    alignItems: "center",
    gap: 6,
  },

  dayDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#252525",
    borderWidth: 1,
    borderColor: "#333",
  },

  dayDotCompleted: {
    backgroundColor: "#f59e0b",
    borderColor: "#f59e0b",
  },

  dayLabel: {
    color: "#666",
    fontSize: 9,
    fontWeight: "700",
  },
});

export default StreakCard;
