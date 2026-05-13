import { Event } from "@/app/types/event";
import EventCard from "@/components/EventCard";
import LoadingSpinner from "@/components/loadingSpinner";
import { useFinishedEvents, useUpcomingEvents } from "@/hooks/useEvents";
import { useState } from "react";
import { FlatList, RefreshControl, StyleSheet, View } from "react-native";
import { SegmentedButtons, Snackbar, Text } from "react-native-paper";

export default function HomeScreen() {
  const [tab, setTab] = useState<"upcoming" | "finished">("upcoming");

  const upcoming = useUpcomingEvents();
  const finished = useFinishedEvents();

  const activeQuery = tab === "upcoming" ? upcoming : finished;
  const events: Event[] = activeQuery.data?.listEvents ?? [];

  return (
    <View style={styles.container}>
      {/* Tab switcher */}
      <SegmentedButtons
        value={tab}
        onValueChange={(v) => setTab(v as "upcoming" | "finished")}
        style={styles.segment}
        buttons={[
          { value: "upcoming", label: "Upcoming", icon: "calendar-clock" },
          { value: "finished", label: "Selesai", icon: "calendar-check" },
        ]}
      />

      {/* Conditional rendering berdasarkan state dari TanStack */}
      {activeQuery.isLoading ? (
        <LoadingSpinner />
      ) : activeQuery.isError ? (
        <View style={styles.center}>
          <Text>Gagal memuat data. Coba lagi.</Text>
        </View>
      ) : (
        <FlatList
          data={events}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <EventCard event={item} />}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={activeQuery.isFetching}
              onRefresh={activeQuery.refetch}
            />
          }
          ListEmptyComponent={
            <View style={styles.center}>
              <Text>Tidak ada event.</Text>
            </View>
          }
        />
      )}

      {/* Error snackbar */}
      <Snackbar
        visible={activeQuery.isError}
        onDismiss={() => {
          activeQuery.refetch();
        }}
        action={{ label: "Coba lagi", onPress: activeQuery.refetch }}
      >
        Koneksi bermasalah
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F6F6" },
  segment: { margin: 16 },
  list: { paddingBottom: 20 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
});
