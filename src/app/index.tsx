import { useGetAccount } from "@/hooks/useGetAccount";
import { Redirect } from "expo-router";

export default function Index() {
  const { isAuthenticated } = useGetAccount();

  return isAuthenticated ? (
    <Redirect href="/(drawer)/(tabs)/quiz" />
  ) : (
    <Redirect href="/(auth)/landing" />
  );
}
