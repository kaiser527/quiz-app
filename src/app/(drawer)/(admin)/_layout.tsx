import CustomDrawerContent from "@/components/client/custom/custom.drawer";
import { useGetAccount } from "@/hooks/useGetAccount";
import { FontAwesome5 } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import Drawer from "expo-router/drawer";
import { useEffect } from "react";

const AdminDrawerLayout = () => {
  const { isAuthenticated, user } = useGetAccount();

  const router = useRouter();
  const pathName = usePathname();

  const isAdmin = user.role === "Admin";

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/(drawer)/(tabs)/quiz");
    }
  }, [pathName]);

  return (
    <Drawer
      drawerContent={(props) => (
        <CustomDrawerContent {...props} isAdmin={true} />
      )}
      screenOptions={{
        drawerHideStatusBarOnOpen: true,
        drawerActiveTintColor: "#FC3C44",
        drawerActiveBackgroundColor: "#2A1618",
        drawerInactiveTintColor: "#A1A1AA",
      }}
    >
      <Drawer.Screen
        name="quiz"
        options={{
          title: "Manage quiz",
          drawerIcon: ({ color }) => (
            <FontAwesome5 name="book" size={20} color={color} />
          ),
        }}
      />
      <Drawer.Protected guard={isAdmin}>
        <Drawer.Screen
          name="user"
          options={{
            title: "Manage User",
            drawerIcon: ({ color }) => (
              <FontAwesome5 name="user" size={20} color={color} />
            ),
          }}
        />
      </Drawer.Protected>
      <Drawer.Screen
        name="grade"
        options={{
          title: "Grade Essay",
          drawerIcon: ({ color }) => (
            <FontAwesome5 name="file-alt" size={20} color={color} />
          ),
        }}
      />
    </Drawer>
  );
};

export default AdminDrawerLayout;
