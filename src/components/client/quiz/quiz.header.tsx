import { colors, fontSize } from "@/constants/tokens";
import { IQuiz } from "@/types/backend";
import { FontAwesome6 } from "@expo/vector-icons";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

interface IProps {
  quizCount: number;
  selectedType: "All" | IQuiz["type"];
  setSelectedType: (v: "All" | IQuiz["type"]) => void;
  setCurrentPage: (v: number) => void;
  title: string;
  setTitle: (v: string) => void;
  selectedDifficulty: "All" | IQuiz["difficulty"];
  setSelectedDifficulty: (v: "All" | IQuiz["difficulty"]) => void;
}

const QuizHeader = ({
  quizCount,
  selectedType,
  setCurrentPage,
  setSelectedType,
  selectedDifficulty,
  setSelectedDifficulty,
  title,
  setTitle,
}: IProps) => {
  const [difficultyOpen, setDifficultyOpen] = useState(false);

  return (
    <>
      {/* Hero */}
      <View style={styles.hero}>
        <View style={styles.heroIcon}>
          <FontAwesome6 name="brain" size={20} color={colors.primary} />
        </View>

        <View style={styles.heroContent}>
          <Text style={styles.heroEyebrow}>PRACTICE & IMPROVE</Text>

          <Text style={styles.title}>Test your knowledge</Text>

          <Text style={styles.subtitle}>
            Choose a quiz and challenge yourself.
          </Text>
        </View>
      </View>

      {/* Quiz stats */}
      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <View style={styles.statIcon}>
            <FontAwesome6 name="layer-group" size={13} color={colors.primary} />
          </View>

          <View>
            <Text style={styles.statValue}>{quizCount}</Text>
            <Text style={styles.statLabel}>Quizzes</Text>
          </View>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <View style={styles.statIcon}>
            <FontAwesome6 name="bolt" size={13} color="#faad14" />
          </View>

          <View>
            <Text style={styles.statValue}>5+</Text>
            <Text style={styles.statLabel}>Categories</Text>
          </View>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statItem}>
          <View style={styles.statIcon}>
            <FontAwesome6 name="trophy" size={13} color="#52c41a" />
          </View>

          <View>
            <Text style={styles.statValue}>Ready</Text>
            <Text style={styles.statLabel}>To learn</Text>
          </View>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoryHeader}>
        <View style={styles.categoryHeaderRow}>
          <View style={styles.categoryTitle}>
            <Text style={styles.sectionTitle}>Explore quizzes</Text>

            <Text style={styles.categorySubtitle}>
              Find the right challenge for you
            </Text>
          </View>

          {/* Difficulty Select */}
          <View style={styles.difficultyWrapper}>
            <Pressable
              onPress={() => setDifficultyOpen((prev) => !prev)}
              style={[
                styles.difficultySelect,
                difficultyOpen && styles.difficultySelectActive,
              ]}
            >
              <FontAwesome6 name="sliders" size={11} color={colors.primary} />

              <Text style={styles.difficultySelectText}>
                {selectedDifficulty === "All"
                  ? "Difficulty"
                  : selectedDifficulty}
              </Text>

              <FontAwesome6
                name={difficultyOpen ? "chevron-up" : "chevron-down"}
                size={9}
                color="#666"
              />
            </Pressable>

            {difficultyOpen && (
              <View style={styles.difficultyDropdown}>
                {(["All", "Easy", "Medium", "Hard"] as const).map((item) => {
                  const active = selectedDifficulty === item;

                  return (
                    <Pressable
                      key={item}
                      onPress={() => {
                        setSelectedDifficulty(item);
                        setCurrentPage(1);
                        setDifficultyOpen(false);
                      }}
                      style={[
                        styles.difficultyOption,
                        active && styles.difficultyOptionActive,
                      ]}
                    >
                      <View style={styles.difficultyOptionLeft}>
                        <View
                          style={[
                            styles.difficultyDot,
                            item === "Easy" && styles.easyDot,
                            item === "Medium" && styles.mediumDot,
                            item === "Hard" && styles.hardDot,
                          ]}
                        />

                        <Text
                          style={[
                            styles.difficultyOptionText,
                            active && styles.difficultyOptionTextActive,
                          ]}
                        >
                          {item}
                        </Text>
                      </View>

                      {active && (
                        <FontAwesome6
                          name="check"
                          size={11}
                          color={colors.primary}
                        />
                      )}
                    </Pressable>
                  );
                })}
              </View>
            )}
          </View>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
      >
        {["All", "Reading", "Listening", "Writing", "Grammar", "Mixed"].map(
          (item) => {
            const active = selectedType === item;

            return (
              <Pressable
                key={item}
                onPress={() => {
                  setSelectedType(item as "All" | IQuiz["type"]);
                  setCurrentPage(1);
                }}
                style={[styles.filter, active && styles.filterActive]}
              >
                {item !== "All" && (
                  <FontAwesome6
                    name={
                      item === "Reading"
                        ? "book-open"
                        : item === "Listening"
                        ? "headphones"
                        : item === "Writing"
                        ? "pen"
                        : item === "Grammar"
                        ? "spell-check"
                        : "shuffle"
                    }
                    size={11}
                    color={active ? "#fff" : "#777"}
                  />
                )}

                {item === "All" && (
                  <FontAwesome6
                    name="layer-group"
                    size={11}
                    color={active ? "#fff" : "#777"}
                  />
                )}

                <Text
                  style={[styles.filterText, active && styles.filterTextActive]}
                >
                  {item}
                </Text>
              </Pressable>
            );
          }
        )}
      </ScrollView>

      {/* Search */}
      <View style={styles.searchContainer}>
        <FontAwesome6 name="magnifying-glass" size={14} color="#666" />

        <TextInput
          value={title}
          onChangeText={(value) => {
            setTitle(value);
            setCurrentPage(1);
          }}
          placeholder="Search quiz name..."
          placeholderTextColor="#555"
          style={styles.searchInput}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
        />

        {title.length > 0 && (
          <Pressable
            onPress={() => {
              setTitle("");
              setCurrentPage(1);
            }}
            hitSlop={10}
            style={styles.clearButton}
          >
            <FontAwesome6 name="xmark" size={12} color="#888" />
          </Pressable>
        )}
      </View>

      {/* Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Available quizzes</Text>

        <Text style={styles.sectionSubtitle}>
          {selectedType === "All"
            ? "All challenges"
            : `${selectedType} quizzes`}
        </Text>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  difficultyWrapper: {
    position: "relative",
    marginLeft: 12,
    zIndex: 100,
  },

  difficultySelect: {
    height: 34,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 11,
    borderRadius: 10,
    backgroundColor: "#181818",
    borderWidth: 1,
    borderColor: "#292929",
  },

  difficultySelectActive: {
    borderColor: colors.primary,
  },

  difficultySelectText: {
    color: "#aaa",
    fontSize: 11,
    fontWeight: "700",
  },

  difficultyDropdown: {
    position: "absolute",
    top: 40,
    right: 0,
    width: 145,
    padding: 6,
    borderRadius: 12,
    backgroundColor: "#171717",
    borderWidth: 1,
    borderColor: "#292929",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 10,
  },

  difficultyOption: {
    height: 38,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 9,
    borderRadius: 8,
  },

  difficultyOptionActive: {
    backgroundColor: "#242424",
  },

  difficultyOptionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  difficultyDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#777",
  },

  easyDot: {
    backgroundColor: "#52c41a",
  },

  mediumDot: {
    backgroundColor: "#faad14",
  },

  hardDot: {
    backgroundColor: "#ff4d4f",
  },

  difficultyOptionText: {
    color: "#888",
    fontSize: 11,
    fontWeight: "600",
  },

  difficultyOptionTextActive: {
    color: "#fff",
  },

  categoryHeader: {
    marginBottom: 12,
  },

  categoryHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  categoryTitle: {
    flex: 1,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  difficultyModal: {
    width: "100%",
    maxWidth: 320,
    padding: 8,
    borderRadius: 16,
    backgroundColor: "#171717",
    borderWidth: 1,
    borderColor: "#292929",
  },

  modalHeader: {
    height: 46,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },

  modalTitle: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "800",
  },

  searchContainer: {
    height: 40,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginTop: 14,
    borderRadius: 14,
    backgroundColor: "#171717",
    borderWidth: 1,
    borderColor: "#292929",
  },

  searchInput: {
    flex: 1,
    height: "100%",
    marginLeft: 10,
    paddingVertical: 0,
    color: "#fff",
    fontSize: 13,
    fontWeight: "500",
  },

  clearButton: {
    width: 28,
    height: 28,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#242424",
  },

  hero: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 4,
    paddingTop: 8,
    paddingBottom: 20,
  },

  heroIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(252,60,68,0.12)",
    borderWidth: 1,
    borderColor: "rgba(252,60,68,0.25)",
    marginRight: 13,
  },

  heroContent: {
    flex: 1,
  },

  heroEyebrow: {
    color: colors.primary,
    fontSize: fontSize.xs - 1,
    fontWeight: "800",
    letterSpacing: 1.4,
    marginBottom: 4,
  },

  title: {
    color: "#fff",
    fontSize: 25,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  subtitle: {
    color: "#777",
    fontSize: fontSize.xs,
    marginTop: 5,
  },

  statsCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#171717",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#292929",
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 24,
  },

  statItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  statIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#202020",
  },

  statValue: {
    color: "#fff",
    fontSize: fontSize.xs + 2,
    fontWeight: "800",
  },

  statLabel: {
    color: "#666",
    fontSize: fontSize.xs,
    marginTop: 2,
  },

  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: "#292929",
  },

  sectionTitle: {
    color: "#fff",
    fontSize: fontSize.sm + 1,
    fontWeight: "800",
  },

  categorySubtitle: {
    color: "#666",
    fontSize: fontSize.xs,
    marginTop: 4,
  },

  filters: {
    gap: 8,
    paddingRight: 20,
    paddingBottom: 4,
  },

  filter: {
    height: 38,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 13,
    borderRadius: 11,
    backgroundColor: "#181818",
    borderWidth: 1,
    borderColor: "#292929",
  },

  filterActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 7,
    elevation: 4,
  },

  filterText: {
    color: "#777",
    fontSize: 11,
    fontWeight: "700",
  },

  filterTextActive: {
    color: "#fff",
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 24,
    marginBottom: 13,
  },

  sectionSubtitle: {
    color: colors.primary,
    fontSize: fontSize.xs,
    marginTop: 3,
  },
});

export default QuizHeader;
