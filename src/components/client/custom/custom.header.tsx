import DrawerToggle from "@/components/share/drawer-toggle";
import { colors, fontSize } from "@/constants/tokens";
import { Text, View } from "react-native";

interface IProps {
  title: string;
}

const CustomHeader = (props: IProps) => {
  const { title } = props;

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Text
        style={{
          fontSize: fontSize.base,
          color: colors.text,
          fontWeight: 500,
          alignSelf: "flex-start",
        }}
      >
        {title}
      </Text>
      <DrawerToggle />
    </View>
  );
};

export default CustomHeader;
