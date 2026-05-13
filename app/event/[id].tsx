import { useEventDetail } from "@/hooks/useEvents";
import { useLocalSearchParams } from "expo-router";
import { Image, Linking, ScrollView, StyleSheet, View } from "react-native";
import { Button, Chip, Divider, Surface, Text } from "react-native-paper";

import LoadingSpinner from "@/components/loadingSpinner";
export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isLoading, isError } = useEventDetail(id);

  if (isLoading) return <LoadingSpinner message="Memuat detail event..." />;

  if (isError || !data?.event) {
    return (
      <View style={styles.center}>
        <Text>Event tidak ditemukan.</Text>
      </View>
    );
  }

  const event = data.event;
  const slotsLeft = event.quota - event.registrants;

  return (
    <ScrollView style={styles.container}>
      {/* Banner image */}
      <Image source={{ uri: event.mediaCover }} style={styles.banner} />

      <Surface style={styles.card} elevation={1}>
        {/* Judul & organizer */}
        <Text variant="headlineSmall" style={styles.title}>
          {event.name}
        </Text>
        <Text variant="bodyMedium" style={styles.sub}>
          {event.ownerName} • {event.cityName}
        </Text>

        <Divider style={styles.divider} />

        {/* Info quota */}
        <View style={styles.row}>
          <Chip icon="account-group">{event.registrants} pendaftar</Chip>
          <Chip
            icon={slotsLeft > 0 ? "check" : "close"}
            style={{ backgroundColor: slotsLeft > 0 ? "#E8F5E9" : "#FFEBEE" }}
          >
            {slotsLeft > 0 ? `${slotsLeft} slot` : "Penuh"}
          </Chip>
        </View>

        <Divider style={styles.divider} />

        {/* Waktu */}
        <Text variant="labelMedium" style={styles.label}>
          WAKTU PELAKSANAAN
        </Text>
        <Text variant="bodyMedium">
          {new Date(event.beginTime).toLocaleString("id-ID")}
        </Text>
        <Text variant="bodySmall" style={styles.sub}>
          s/d {new Date(event.endTime).toLocaleString("id-ID")}
        </Text>

        <Divider style={styles.divider} />

        {/* Deskripsi */}
        <Text variant="labelMedium" style={styles.label}>
          TENTANG EVENT
        </Text>
        <Text variant="bodyMedium" style={styles.desc}>
          {event.summary}
        </Text>

        {/* Tombol daftar */}
        <Button
          mode="contained"
          style={styles.btn}
          icon="open-in-new"
          disabled={slotsLeft <= 0}
          onPress={() => Linking.openURL(event.link)}
        >
          {slotsLeft > 0 ? "Daftar Sekarang" : "Kuota Habis"}
        </Button>
      </Surface>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F6F6" },
  banner: { width: "100%", height: 220 },
  card: { margin: 16, padding: 20, borderRadius: 16, gap: 8 },
  title: { fontWeight: "700" },
  sub: { opacity: 0.6 },
  label: { opacity: 0.5, letterSpacing: 1, marginTop: 4 },
  divider: { marginVertical: 12 },
  row: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  desc: { lineHeight: 22 },
  btn: { marginTop: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
