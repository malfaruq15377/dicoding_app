import { Event } from "@/app/types/event";
import { router } from "expo-router";
import { StyleSheet } from "react-native";
import { Card, Chip, Text } from "react-native-paper";

interface Props {
  event: Event;
}

export default function EventCard({ event }: Props) {
  const slotsLeft = event.quota - event.registrants;

  const handlePress = () => {
    router.push(`/event/${event.id}`);
  };

  return (
    <Card style={styles.card} onPress={handlePress} mode="elevated">
      <Card.Cover source={{ uri: event.mediaCover }} style={styles.cover} />
      <Card.Content style={styles.content}>
        <Text variant="titleMedium" numberOfLines={2} style={styles.title}>
          {event.name}
        </Text>
        <Text variant="bodySmall" style={styles.owner}>
          {event.ownerName} • {event.cityName}
        </Text>
        <Text variant="bodySmall" numberOfLines={2} style={styles.summary}>
          {event.summary}
        </Text>
        <Chip
          icon={slotsLeft > 0 ? "check-circle" : "close-circle"}
          style={{
            ...styles.chip,
            backgroundColor: slotsLeft > 0 ? "#E8F5E9" : "#FFEBEE",
          }}
          textStyle={{
            color: slotsLeft > 0 ? "#2E7D32" : "#C62828",
            fontSize: 11,
          }}
        >
          {slotsLeft > 0 ? `${slotsLeft} slot tersisa` : "Penuh"}
        </Chip>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 16, marginVertical: 8 },
  cover: { height: 160 },
  content: { paddingTop: 12, gap: 6 },
  title: { fontWeight: "700" },
  owner: { opacity: 0.6 },
  summary: { opacity: 0.7 },
  chip: { alignSelf: "flex-start", marginTop: 4 },
});
