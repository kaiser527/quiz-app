import CustomDrawerContent from "@/components/client/custom/custom.drawer";
import { useGetAccount } from "@/hooks/useGetAccount";
import { FontAwesome, FontAwesome6 } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";

const DrawerLayout = () => {
  const { isAuthenticated, user } = useGetAccount();
  const isUser = user.role === "User";

  return (
    <Drawer
      drawerContent={(props) => (
        <CustomDrawerContent {...props} isAdmin={false} />
      )}
      screenOptions={{
        drawerHideStatusBarOnOpen: true,
        drawerActiveTintColor: "#FC3C44",
        drawerActiveBackgroundColor: "#2A1618",
        drawerInactiveTintColor: "#A1A1AA",
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          headerShown: false,
          title: "Home",
          drawerIcon: ({ color }) => (
            <FontAwesome name="home" size={20} color={String(color)} />
          ),
        }}
      />
      <Drawer.Protected guard={isAuthenticated && !isUser}>
        <Drawer.Screen
          name="(admin)"
          options={{
            headerShown: false,
            title: "Admin",
            drawerIcon: ({ color }) => (
              <FontAwesome6 name="gear" size={17} color={color} />
            ),
          }}
        />
      </Drawer.Protected>
      <Drawer.Screen
        name="account"
        options={{
          headerShown: false,
          title: "Account info",
          drawerIcon: ({ color }) => (
            <FontAwesome name="user-circle" size={20} color={String(color)} />
          ),
        }}
      />
      <Drawer.Screen
        name="about"
        options={{
          headerShown: false,
          title: "About",
          drawerIcon: ({ color }) => (
            <FontAwesome6 name="circle-info" size={18} color={color} />
          ),
        }}
      />
    </Drawer>
  );
};

export default DrawerLayout;
