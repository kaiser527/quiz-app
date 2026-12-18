import DrawerToggle from "@/components/share/drawer-toggle";
import BackToPreviousIcon from "@/components/share/previous";
import { colors, fontSize } from "@/constants/tokens";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const AboutScreen = () => {
  const handleOpenLink = async (url: string) => {
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerToggle}>
        <BackToPreviousIcon />
        <DrawerToggle />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <MaterialIcons name="school" size={42} color={colors.text} />
          </View>

          <Text style={styles.appName}>Quiz App</Text>

          <Text style={styles.version}>Version 1.0.0</Text>
        </View>

        {/* About */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconWrapper}>
              <MaterialIcons
                name="info-outline"
                size={21}
                color={colors.primary}
              />
            </View>

            <Text style={styles.cardTitle}>About the app</Text>
          </View>

          <Text style={styles.description}>
            Quiz App is a simple and interactive platform designed to help you
            test your knowledge, practice different topics, and track your
            learning progress.
          </Text>

          <Text style={styles.description}>
            Challenge yourself with quizzes, review your results, and improve
            your knowledge one question at a time.
          </Text>
        </View>

        {/* Features */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconWrapper}>
              <MaterialIcons
                name="auto-awesome"
                size={21}
                color={colors.primary}
              />
            </View>

            <Text style={styles.cardTitle}>Features</Text>
          </View>

          <View style={styles.feature}>
            <MaterialIcons name="quiz" size={21} color={colors.primary} />

            <Text style={styles.featureText}>
              Take quizzes on different topics
            </Text>
          </View>

          <View style={styles.feature}>
            <MaterialIcons name="bar-chart" size={21} color={colors.primary} />

            <Text style={styles.featureText}>Track your quiz performance</Text>
          </View>

          <View style={styles.feature}>
            <MaterialIcons name="history" size={21} color={colors.primary} />

            <Text style={styles.featureText}>Review your quiz history</Text>
          </View>

          <View style={styles.feature}>
            <MaterialIcons
              name="person-outline"
              size={21}
              color={colors.primary}
            />

            <Text style={styles.featureText}>Manage your personal profile</Text>
          </View>
        </View>

        {/* Developer */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconWrapper}>
              <Feather name="code" size={20} color={colors.primary} />
            </View>

            <Text style={styles.cardTitle}>Developer</Text>
          </View>

          <Text style={styles.developerName}>Kaiser</Text>

          <Text style={styles.developerDescription}>
            Built with React Native, Expo, and ASP.NET Core.
          </Text>
        </View>

        {/* Links */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconWrapper}>
              <Feather name="link" size={20} color={colors.primary} />
            </View>

            <Text style={styles.cardTitle}>More</Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.linkButton,
              pressed && styles.linkButtonPressed,
            ]}
            onPress={() => handleOpenLink("https://github.com/kaiser527")}
          >
            <View style={styles.linkLeft}>
              <Feather name="github" size={20} color={colors.text} />

              <Text style={styles.linkText}>GitHub</Text>
            </View>

            <Feather name="external-link" size={18} color={colors.inputColor} />
          </Pressable>

          <View style={styles.divider} />

          <Pressable
            style={({ pressed }) => [
              styles.linkButton,
              pressed && styles.linkButtonPressed,
            ]}
            onPress={() => handleOpenLink("mailto:support@example.com")}
          >
            <View style={styles.linkLeft}>
              <MaterialIcons name="email" size={21} color={colors.text} />

              <Text style={styles.linkText}>Contact Support</Text>
            </View>

            <Feather name="chevron-right" size={19} color={colors.inputColor} />
          </Pressable>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Made with ❤️ for learning</Text>

          <Text style={styles.copyright}>
            © 2026 Quiz App. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#141414",
  },

  scrollContent: {
    paddingTop: 42,
    paddingBottom: 40,
  },

  header: {
    alignItems: "center",
    marginBottom: 25,
  },

  headerToggle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logoContainer: {
    width: 82,
    height: 82,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },

  appName: {
    color: colors.text,
    fontSize: fontSize.lg + 5,
    fontWeight: "700",
  },

  version: {
    color: colors.inputColor,
    fontSize: fontSize.sm - 1,
    marginTop: 5,
  },

  card: {
    backgroundColor: "#1D1D1D",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#2B2B2B",
    padding: 17,
    marginBottom: 12,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#301719",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  cardTitle: {
    color: colors.text,
    fontSize: fontSize.base,
    fontWeight: "700",
  },

  description: {
    color: colors.inputColor,
    fontSize: fontSize.sm,
    lineHeight: 21,
    marginBottom: 9,
  },

  feature: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  featureText: {
    color: colors.inputColor,
    fontSize: fontSize.sm,
    marginLeft: 12,
    flex: 1,
  },

  developerName: {
    color: colors.text,
    fontSize: fontSize.base,
    fontWeight: "600",
    marginBottom: 5,
  },

  developerDescription: {
    color: colors.inputColor,
    fontSize: fontSize.sm,
    lineHeight: 20,
  },

  linkButton: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  linkButtonPressed: {
    opacity: 0.65,
  },

  linkLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  linkText: {
    color: colors.text,
    fontSize: fontSize.sm,
    fontWeight: "500",
  },

  divider: {
    height: 1,
    backgroundColor: "#2B2B2B",
  },

  footer: {
    alignItems: "center",
    marginTop: 8,
    paddingTop: 10,
  },

  footerText: {
    color: colors.inputColor,
    fontSize: fontSize.sm - 1,
  },

  copyright: {
    color: "#666666",
    fontSize: fontSize.sm - 2,
    marginTop: 7,
  },
});

export default AboutScreen;
