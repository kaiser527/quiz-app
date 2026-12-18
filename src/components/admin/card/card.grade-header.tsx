import { colors } from "@/constants/tokens";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { StyleSheet, Text, View } from "react-native";

interface IProps {
  length: number;
}

const GradeEssayHeaderCard = ({ length }: IProps) => {
  return (
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <View style={styles.titleIcon}>
          <FontAwesome6 name="pen-to-square" size={20} color={colors.primary} />
        </View>
        <View style={styles.titleContent}>
          <Text style={styles.title}>Essay Grading</Text>
          <Text style={styles.subtitle}>
            Review and grade submitted essay answers
          </Text>
        </View>
      </View>
      <View style={styles.summaryCard}>
        <View style={styles.summaryIcon}>
          <FontAwesome6 name="hourglass-half" size={16} color="#f59e0b" />
        </View>
        <View style={styles.summaryContent}>
          <Text style={styles.summaryValue}>{length}</Text>
          <Text style={styles.summaryLabel}>
            Submission
            {length === 1 ? "" : "s"} waiting for grading
          </Text>
        </View>
      </View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Pending submissions</Text>
        <View style={styles.pendingBadge}>
          <Text style={styles.pendingBadgeText}>{length}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 6,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  titleIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: `${colors.primary}12`,
    borderWidth: 1,
    borderColor: `${colors.primary}25`,
    marginRight: 12,
  },

  titleContent: {
    flex: 1,
  },

  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "800",
  },

  subtitle: {
    color: "#888",
    fontSize: 13,
    marginTop: 4,
  },

  summaryCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#181818",
    borderWidth: 1,
    borderColor: "#292929",
    borderRadius: 16,
    padding: 15,
    marginBottom: 24,
  },

  summaryIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(245, 158, 11, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(245, 158, 11, 0.18)",
    marginRight: 12,
  },

  summaryContent: {
    flex: 1,
  },

  summaryValue: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
  },

  summaryLabel: {
    color: "#888",
    fontSize: 12,
    marginTop: 2,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  sectionTitle: {
    flex: 1,
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  pendingBadge: {
    minWidth: 26,
    height: 26,
    paddingHorizontal: 8,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: `${colors.primary}18`,
    borderWidth: 1,
    borderColor: `${colors.primary}30`,
  },

  pendingBadgeText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "800",
  },
});

export default GradeEssayHeaderCard;
