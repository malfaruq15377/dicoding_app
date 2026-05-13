import { fetchEventDetail, fetchEvents, searchEvents } from "@/app/sevices/api";
import { useQuery } from "@tanstack/react-query";

export const useUpcomingEvents = () => {
  return useQuery({
    queryKey: ["events", "upcoming"],
    queryFn: () => fetchEvents(1),
    staleTime: 5 * 60 * 1000,
  });
};

export const useFinishedEvents = () => {
  return useQuery({
    queryKey: ["events", "finished"],
    queryFn: () => fetchEvents(-1),
    staleTime: 10 * 60 * 1000,
  });
};

export const useEventDetail = (id: string) => {
  return useQuery({
    queryKey: ["event", id],
    queryFn: () => fetchEventDetail(id),
    enabled: !!id,
  });
};

export const useSearchEvents = (keyword: string) => {
  return useQuery({
    queryKey: ["events", "search", keyword],
    queryFn: () => searchEvents(keyword),
    enabled: keyword.length > 2,
  });
};
