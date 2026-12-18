import { colors } from "@/constants/tokens";
import { IOverall } from "@/types/backend";
import { getGradeStyle } from "@/utils/mapping";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

const SkillSection = ({ overall }: { overall: IOverall }) => {
  const skills = [
    {
      label: "Reading",
      value: overall.readingScore,
      icon: "book-outline" as const,
    },
    {
      label: "Writing",
      value: overall.writingScore,
      icon: "create-outline" as const,
    },
    {
      label: "Listening",
      value: overall.listeningScore,
      icon: "headset-outline" as const,
    },
    {
      label: "Grammar",
      value: overall.grammarScore,
      icon: "language-outline" as const,
    },
  ];

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Skill performance</Text>

          <Text style={styles.sectionSubtitle}>
            Your current level by skill
          </Text>
        </View>

        <View style={styles.overallBadge}>
          <Text style={styles.overallBadgeLabel}>Overall</Text>

          <Text style={styles.overallBadgeValue}>
            {overall.overallScore ?? "—"}
          </Text>
        </View>
      </View>

      <View style={styles.skillGrid}>
        {skills.map((skill) => (
          <View key={skill.label} style={styles.skillCard}>
            <View style={styles.skillTop}>
              <View style={styles.skillIcon}>
                <Ionicons name={skill.icon} size={17} color={colors.primary} />
              </View>

              <Text style={styles.skillName}>{skill.label}</Text>
            </View>

            <Text style={[styles.skillGrade, getGradeStyle(skill.value)]}>
              {skill.value ?? "—"}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 20,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
  },

  sectionSubtitle: {
    color: "#666",
    fontSize: 11,
    marginTop: 3,
  },

  quizLabel: {
    color: "#555",
    fontSize: 8,
    maxWidth: 55,
    marginTop: 3,
  },

  overallBadge: {
    alignItems: "flex-end",
  },

  overallBadgeLabel: {
    color: "#666",
    fontSize: 9,
    fontWeight: "700",
  },

  overallBadgeValue: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: "900",
    marginTop: 1,
  },

  skillGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  skillCard: {
    width: "48%",
    minHeight: 105,
    backgroundColor: "#181818",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#292929",
    padding: 14,
    justifyContent: "space-between",
  },

  skillTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  skillIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: `${colors.primary}12`,
    marginRight: 9,
  },

  skillName: {
    color: "#aaa",
    fontSize: 11,
    fontWeight: "700",
  },

  skillGrade: {
    fontSize: 34,
    fontWeight: "900",
    marginTop: 8,
  },
});

export default SkillSection;
