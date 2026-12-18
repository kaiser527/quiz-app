import { colors, fontSize } from "@/constants/tokens";
import { REACT_BACKEND_URL } from "@/constants/utils";
import { useGetAccount } from "@/hooks/useGetAccount";
import { FontAwesome } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from "expo-router/drawer";
import { Image, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type CustomDrawerProps = DrawerContentComponentProps & {
  isAdmin: boolean;
};

const CustomDrawerContent = (props: CustomDrawerProps) => {
  const { top, bottom } = useSafeAreaInsets();
  const { user, isAuthenticated } = useGetAccount();

  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView {...props} scrollEnabled={false}>
        <Text
          style={
            isAuthenticated
              ? { ...styles.title }
              : { ...styles.title, marginBottom: 20 }
          }
        >
          {isAuthenticated
            ? props.isAdmin
              ? "Admin side"
              : `Welcome, ${user.firstName}`
            : "Welcome"}
        </Text>
        {isAuthenticated && (
          <View style={{ padding: top - 20 }}>
            <Image
              source={{
                uri: `${REACT_BACKEND_URL}/uploads/images/user/${user.image}`,
              }}
              style={styles.image}
            />
          </View>
        )}
        <DrawerItemList {...props} />
        {props.isAdmin && (
          <DrawerItem
            icon={({ color }) => (
              <FontAwesome name="home" size={20} color={String(color)} />
            )}
            label={"Back to Home"}
            onPress={() => router.push("/(drawer)/(tabs)/quiz")}
          />
        )}
      </DrawerContentScrollView>
      <View
        style={{
          ...styles.footer,
          paddingBottom: 20 + bottom,
        }}
      >
        <Text style={{ color: colors.text, textAlign: "center" }}>
          @ Kaiser's QuizApp
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    borderRadius: 999,
    width: 100,
    height: 100,
    alignSelf: "center",
    marginBottom: 10,
  },
  footer: {
    borderTopColor: colors.text,
    borderTopWidth: 1,
    padding: 20,
  },
  title: {
    color: colors.text,
    alignSelf: "center",
    fontSize: fontSize.base - 2,
    fontWeight: 600,
  },
});

export default CustomDrawerContent;
