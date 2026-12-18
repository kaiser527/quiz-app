import CustomHeader from "@/components/client/custom/custom.header";
import { defaultStyles } from "@/styles";
import { Stack } from "expo-router";
import { View } from "react-native";

const QuizScreenLayout = () => {
  return (
    <View style={defaultStyles.container}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            headerTitle: () => <CustomHeader title="Quizzes" />,
          }}
        />
        <Stack.Screen name="[id]" options={{ headerShown: false }} />
      </Stack>
    </View>
  );
};

export default QuizScreenLayout;
