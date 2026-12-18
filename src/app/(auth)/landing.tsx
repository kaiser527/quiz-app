import { colors } from "@/constants/tokens";
import { defaultStyles } from "@/styles";
import { FontAwesome6 } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const LandingScreen = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={defaultStyles.container}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.backgroundCircleLarge} />
          <View style={styles.backgroundCircleSmall} />

          <View style={styles.quizPreview}>
            <View style={styles.quizPreviewHeader}>
              <View style={styles.quizPreviewIcon}>
                <FontAwesome6
                  name="graduation-cap"
                  size={18}
                  color={colors.primary}
                />
              </View>

              <View style={styles.quizPreviewLines}>
                <View style={styles.lineLarge} />
                <View style={styles.lineSmall} />
              </View>

              <View style={styles.scoreBadge}>
                <Text style={styles.scoreBadgeText}>A+</Text>
              </View>
            </View>

            <View style={styles.answerRow}>
              <View style={styles.answerLetter}>
                <Text style={styles.answerLetterText}>A</Text>
              </View>
              <View style={styles.answerLine} />
            </View>

            <View style={[styles.answerRow, styles.answerCorrect]}>
              <View style={styles.answerLetterCorrect}>
                <Text style={styles.answerLetterText}>B</Text>
              </View>
              <View style={styles.answerLineCorrect} />
              <FontAwesome6 name="circle-check" size={17} color="#22c55e" />
            </View>

            <View style={styles.answerRow}>
              <View style={styles.answerLetter}>
                <Text style={styles.answerLetterText}>C</Text>
              </View>
              <View style={styles.answerLine} />
            </View>

            <View style={styles.answerRow}>
              <View style={styles.answerLetter}>
                <Text style={styles.answerLetterText}>D</Text>
              </View>
              <View style={styles.answerLine} />
            </View>
          </View>

          <View style={styles.floatingCheck}>
            <FontAwesome6 name="check" size={15} color="#22c55e" />
          </View>

          <View style={styles.floatingBulb}>
            <FontAwesome6 name="lightbulb" size={16} color="#f59e0b" />
          </View>

          <View style={styles.floatingBook}>
            <FontAwesome6 name="book-open" size={15} color="#818cf8" />
          </View>
        </View>

        {/* Branding */}
        <View style={styles.branding}>
          <View style={styles.logo}>
            <FontAwesome6
              name="graduation-cap"
              size={28}
              color={colors.primary}
            />
          </View>

          <Text style={styles.title}>
            Quiz <Text style={styles.titleAccent}>App</Text>
          </Text>

          <Text style={styles.subtitle}>
            Test your knowledge, track your progress,{"\n"}
            and improve your skills.
          </Text>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Pressable
            style={({ pressed }) => [
              styles.loginButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.loginButtonText}>Sign in</Text>

            <FontAwesome6 name="arrow-right" size={13} color="#fff" />
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.registerButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => router.push("/register")}
          >
            <Text style={styles.registerButtonText}>Create account</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 18,
  },

  hero: {
    height: 310,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  backgroundCircleLarge: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: `${colors.primary}07`,
  },

  backgroundCircleSmall: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: `${colors.primary}08`,
  },

  quizPreview: {
    width: 260,
    padding: 18,
    borderRadius: 24,
    backgroundColor: "#191919",
    borderWidth: 1,
    borderColor: "#303030",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 10,

    transform: [{ rotate: "-2deg" }],
  },

  quizPreviewHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  quizPreviewIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: `${colors.primary}15`,
    borderWidth: 1,
    borderColor: `${colors.primary}25`,
  },

  quizPreviewLines: {
    flex: 1,
    marginLeft: 11,
    gap: 6,
  },

  lineLarge: {
    width: "75%",
    height: 7,
    borderRadius: 4,
    backgroundColor: "#444",
  },

  lineSmall: {
    width: "45%",
    height: 5,
    borderRadius: 3,
    backgroundColor: "#303030",
  },

  scoreBadge: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: "#22c55e12",
    borderWidth: 1,
    borderColor: "#22c55e25",
  },

  scoreBadgeText: {
    color: "#22c55e",
    fontSize: 11,
    fontWeight: "900",
  },

  answerRow: {
    height: 42,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "#252525",
    marginBottom: 8,
  },

  answerCorrect: {
    backgroundColor: "#22c55e0d",
    borderColor: "#22c55e35",
  },

  answerLetter: {
    width: 24,
    height: 24,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#242424",
  },

  answerLetterCorrect: {
    width: 24,
    height: 24,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#22c55e25",
  },

  answerLetterText: {
    color: "#aaa",
    fontSize: 10,
    fontWeight: "800",
  },

  answerLine: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#2b2b2b",
    marginLeft: 10,
  },

  answerLineCorrect: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#22c55e45",
    marginLeft: 10,
    marginRight: 8,
  },

  floatingCheck: {
    position: "absolute",
    left: 25,
    top: 85,
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#151515",
    borderWidth: 1,
    borderColor: "#22c55e35",
    transform: [{ rotate: "-8deg" }],
  },

  floatingBulb: {
    position: "absolute",
    right: 25,
    top: 65,
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#151515",
    borderWidth: 1,
    borderColor: "#f59e0b35",
    transform: [{ rotate: "8deg" }],
  },

  floatingBook: {
    position: "absolute",
    right: 38,
    bottom: 35,
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#151515",
    borderWidth: 1,
    borderColor: "#818cf835",
    transform: [{ rotate: "6deg" }],
  },

  branding: {
    alignItems: "center",
    marginTop: 4,
  },

  logo: {
    width: 62,
    height: 62,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: `${colors.primary}12`,
    borderWidth: 1,
    borderColor: `${colors.primary}30`,
    marginBottom: 13,
  },

  title: {
    color: "#fff",
    fontSize: 31,
    fontWeight: "900",
    letterSpacing: -1,
  },

  titleAccent: {
    color: colors.primary,
  },

  subtitle: {
    color: "#777",
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
    marginTop: 9,
  },

  actions: {
    gap: 11,
    marginTop: "auto",
  },

  loginButton: {
    height: 54,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 5,
  },

  loginButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "800",
  },

  registerButton: {
    height: 54,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#171717",
    borderWidth: 1,
    borderColor: "#303030",
  },

  registerButtonText: {
    color: "#eee",
    fontSize: 14,
    fontWeight: "800",
  },

  buttonPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },
});

export default LandingScreen;
