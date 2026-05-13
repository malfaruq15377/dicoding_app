import { appTheme } from "@/constants/theme";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { PaperProvider } from "react-native-paper";

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider theme={appTheme}>
        <Stack>
          <Stack.Screen
            name="index"
            options={{ title: "Dicoding Events", headerShown: true }}
          />
          <Stack.Screen
            name="event/[id]"
            options={{ title: "Detail Event", headerBackTitle: "Kembali" }}
          />
        </Stack>
      </PaperProvider>
    </QueryClientProvider>
  );
}
