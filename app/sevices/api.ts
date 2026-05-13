import { EventDetailResponse, EventsResponse } from "@/app/types/event";

const BASE_URL = "https://event-api.dicoding.dev";

export const fetchEvents = async (
  active: 1 | -1 = 1,
): Promise<EventsResponse> => {
  const response = await fetch(`${BASE_URL}/events?active=${active}`);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

export const fetchEventDetail = async (
  id: string,
): Promise<EventDetailResponse> => {
  const response = await fetch(`${BASE_URL}/events/${id}`);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

export const searchEvents = async (
  keyword: string,
): Promise<EventsResponse> => {
  const response = await fetch(`${BASE_URL}/events?active=-1&q=${keyword}`);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};
