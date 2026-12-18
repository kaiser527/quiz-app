import CustomHeader from "@/components/client/custom/custom.header";
import { defaultStyles } from "@/styles";
import { Stack } from "expo-router";
import { View } from "react-native";

const ProgressScreenLayout = () => {
  return (
    <View style={defaultStyles.container}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            headerTitle: () => <CustomHeader title="Progress" />,
          }}
        />
      </Stack>
    </View>
  );
};

export default ProgressScreenLayout;
