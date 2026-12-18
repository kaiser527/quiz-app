import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

const InsightCard = ({ text }: { text: string }) => {
  return (
    <View style={styles.insightCard}>
      <View style={styles.insightIcon}>
        <Ionicons name="bulb-outline" size={21} color="#f59e0b" />
      </View>
      <View style={styles.insightContent}>
        <Text style={styles.insightTitle}>Insight</Text>
        <Text style={styles.insightText}>{text}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  insightCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#181818",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#292929",
    padding: 16,
    marginBottom: 12,
  },

  insightIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f59e0b12",
    borderWidth: 1,
    borderColor: "#f59e0b25",
    marginRight: 13,
  },

  insightContent: {
    flex: 1,
  },

  insightTitle: {
    color: "#aaa",
    fontSize: 11,
    fontWeight: "700",
    marginBottom: 4,
  },

  insightText: {
    color: "#fff",
    fontSize: 13,
    lineHeight: 19,
    fontWeight: "600",
  },
});

export default InsightCard;
