import { colors } from "@/constants/tokens";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

const LoadingAccount = () => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <ActivityIndicator size="large" color={colors.primary} />

        <Text style={styles.title}>Welcome back</Text>

        <Text style={styles.subtitle}>Loading your account...</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },

  content: {
    alignItems: "center",
  },

  title: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: "600",
    color: colors.text,
  },

  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: colors.textMuted,
  },
});

export default LoadingAccount;
