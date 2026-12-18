import { colors } from "@/constants/tokens";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import { DrawerActions } from "expo-router/react-navigation";
import { TouchableOpacity } from "react-native";

const DrawerToggle = () => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
    >
      <Ionicons name="menu" size={28} color={colors.text} />
    </TouchableOpacity>
  );
};

export default DrawerToggle;
