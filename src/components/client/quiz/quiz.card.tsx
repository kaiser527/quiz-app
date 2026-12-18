import { colors, fontSize } from "@/constants/tokens";
import { REACT_BACKEND_URL } from "@/constants/utils";
import { IQuiz } from "@/types/backend";
import { getDifficultyColor, getQuizIcon, getTypeColor } from "@/utils/mapping";
import { FontAwesome6 } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

const QuizCard = ({ quiz, onPress }: { quiz: IQuiz; onPress: () => void }) => {
  const minutes = Math.ceil(quiz.timeSeconds / 60);
  const imageUri = `${REACT_BACKEND_URL}/uploads/images/quiz/${quiz.image}`;

  const difficultyColor = getDifficultyColor(quiz.difficulty);
  const typeColor = getTypeColor(quiz.type);
  const quizIcon = getQuizIcon(quiz.type);

  return (
    <Pressable
      onPress={onPress}
      onLongPress={async () => {
        await Clipboard.setStringAsync(quiz.title);
      }}
      delayLongPress={500}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.imageContainer}>
        {quiz.image ? (
          <Image
            source={{ uri: imageUri }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <View
              style={[
                styles.placeholderIcon,
                { backgroundColor: `${typeColor}18` },
              ]}
            >
              <FontAwesome6 name={quizIcon} size={30} color={typeColor} />
            </View>
          </View>
        )}
        <View style={styles.imageOverlay} />
        <View style={styles.topRow}>
          <View style={[styles.typeBadge, { borderColor: `${typeColor}55` }]}>
            <FontAwesome6 name={quizIcon} size={11} color={typeColor} />

            <Text style={[styles.typeText, { color: typeColor }]}>
              {quiz.type}
            </Text>
          </View>

          <View style={styles.difficultyBadge}>
            <View
              style={[
                styles.difficultyDot,
                {
                  backgroundColor: difficultyColor,
                },
              ]}
            />

            <Text style={styles.difficultyText}>{quiz.difficulty}</Text>
          </View>
        </View>

        <View style={styles.imageBottom}>
          <Text style={styles.imageTitle} numberOfLines={2}>
            {quiz.title}
          </Text>

          <View style={styles.titleMeta}>
            <FontAwesome6
              name="circle-play"
              size={11}
              color="rgba(255,255,255,0.7)"
            />

            <Text style={styles.startHint}>Start learning</Text>
          </View>
        </View>
      </View>

      <View style={styles.cardContent}>
        <View style={styles.statsRow}>
          <Stat
            icon="list-check"
            value={quiz?.questionCount ?? 0}
            label="Questions"
          />

          <View style={styles.statDivider} />

          <Stat icon="clock" value={minutes} label="Minutes" />

          <View style={styles.statDivider} />

          <View style={styles.stat}>
            <View
              style={[
                styles.statIcon,
                {
                  backgroundColor: `${difficultyColor}15`,
                },
              ]}
            >
              <FontAwesome6
                name="gauge-high"
                size={12}
                color={difficultyColor}
              />
            </View>

            <View>
              <Text style={[styles.statValue, { color: difficultyColor }]}>
                {quiz.difficulty}
              </Text>

              <Text style={styles.statLabel}>Level</Text>
            </View>
          </View>
        </View>
        <View style={styles.cardFooter}>
          <View style={styles.footerText}>
            <Text style={styles.readyText}>READY TO START?</Text>

            <Text style={styles.practiceText}>Test your knowledge</Text>
          </View>

          <View style={styles.startButton}>
            <Text style={styles.startText}>Start</Text>

            <View style={styles.startArrow}>
              <FontAwesome6
                name="arrow-right"
                size={10}
                color={colors.primary}
              />
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const Stat = ({
  icon,
  value,
  label,
}: {
  icon: string;
  value: number;
  label: string;
}) => {
  return (
    <View style={styles.stat}>
      <View style={styles.statIcon}>
        <FontAwesome6 name={icon} size={12} color="#a1a1aa" />
      </View>
      <View>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#111113",
    borderRadius: 22,
    overflow: "hidden",
    marginBottom: 18,

    borderWidth: 1,
    borderColor: "#242428",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.35,
    shadowRadius: 18,

    elevation: 8,
  },

  cardPressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.92,
  },

  /* =========================
     IMAGE
  ========================= */

  imageContainer: {
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: "#19191c",
    position: "relative",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  imagePlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#18181b",
  },

  placeholderIcon: {
    width: 68,
    height: 68,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },

  imageOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0,0,0,0.12)",
  },

  /* =========================
     TOP
  ========================= */

  topRow: {
    position: "absolute",
    top: 14,
    left: 14,
    right: 14,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  typeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,

    paddingHorizontal: 12,
    paddingVertical: 8,

    borderRadius: 999,

    backgroundColor: "rgba(10,10,12,0.72)",

    borderWidth: 1,

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },

  typeText: {
    fontSize: fontSize.xs,
    fontWeight: "800",
    letterSpacing: 0.4,
  },

  difficultyBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,

    paddingHorizontal: 12,
    paddingVertical: 8,

    borderRadius: 999,

    backgroundColor: "rgba(10,10,12,0.72)",

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },

  difficultyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  difficultyText: {
    color: "#f4f4f5",
    fontSize: fontSize.xs,
    fontWeight: "700",
  },

  /* =========================
     TITLE
  ========================= */

  imageBottom: {
    position: "absolute",
    left: 18,
    right: 18,
    bottom: 18,
  },

  imageTitle: {
    color: "#fff",

    // Your base size is 22, so this gives
    // the title a little more presence.
    fontSize: fontSize.base + 2,
    lineHeight: fontSize.base + 7,

    fontWeight: "800",
    letterSpacing: -0.5,

    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: {
      width: 0,
      height: 2,
    },
    textShadowRadius: 8,
  },

  titleMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,

    marginTop: 9,
  },

  startHint: {
    color: "rgba(255,255,255,0.68)",
    fontSize: fontSize.xs,
    fontWeight: "600",
  },

  /* =========================
     CONTENT
  ========================= */

  cardContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 15,
  },

  /* =========================
     STATS
  ========================= */

  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 16,
  },

  stat: {
    flex: 1,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    gap: 9,
  },

  statIcon: {
    width: 32,
    height: 32,

    borderRadius: 10,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "#1d1d21",
  },

  statValue: {
    color: "#f4f4f5",

    // Was 12
    fontSize: fontSize.xs,

    fontWeight: "800",
  },

  statLabel: {
    color: "#71717a",

    // Was 8.5 — now much easier to read
    fontSize: 10,

    fontWeight: "500",

    marginTop: 2,
  },

  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: "#27272a",
  },

  /* =========================
     FOOTER
  ========================= */

  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    paddingTop: 14,

    borderTopWidth: 1,
    borderTopColor: "#252529",
  },

  footerText: {
    flex: 1,
  },

  readyText: {
    color: "#71717a",

    // Was 8
    fontSize: 10,

    fontWeight: "800",

    letterSpacing: 0.8,

    marginBottom: 4,
  },

  practiceText: {
    color: "#e4e4e7",

    // Was 12
    fontSize: fontSize.xs + 1,

    fontWeight: "700",
  },

  /* =========================
     START BUTTON
  ========================= */

  startButton: {
    height: 44,

    paddingLeft: 17,
    paddingRight: 7,

    borderRadius: 14,

    flexDirection: "row",
    alignItems: "center",

    gap: 10,

    backgroundColor: colors.primary,

    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.22,
    shadowRadius: 10,

    elevation: 5,
  },

  startText: {
    color: "#fff",

    // Was 11
    fontSize: fontSize.xs,

    fontWeight: "800",
  },

  startArrow: {
    width: 30,
    height: 30,

    borderRadius: 9,

    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "#fff",
  },
});

export default QuizCard;
