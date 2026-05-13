import { StyleSheet, View } from "react-native";
import { ActivityIndicator, Text } from "react-native-paper";

interface Props {
  message?: string;
}

export default function LoadingSpinner({ message = "Memuat..." }: Props) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  text: {
    opacity: 0.6,
  },
});
