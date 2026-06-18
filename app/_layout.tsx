import { Stack } from "expo-router";
import { TaskProvider } from "../context/TaskContext";

export default function RootLayout() {
  return (
    <TaskProvider>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="details/[id]"
          options={{
            title: "Detalhes",
            headerStyle: {
              backgroundColor: "#f80000",
            },
            headerTintColor: "#fff",
          }}
        />
      </Stack>
    </TaskProvider>
  );
}