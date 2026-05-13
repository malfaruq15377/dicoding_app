export interface Event {
    id: string;
    name: string;
    summary: string;
    description: string;
    imageLogo: string;
    mediaCover: string;
    category: string;
    ownerName: string;
    cityName: string;
    quota: number;
    registrants: number;
    beginTime: string;
    endTime: string;
    link: string;
  }
  
  export interface EventsResponse {
    error: boolean;
    message: string;
    listEvents: Event[];
  }
  
  export interface EventDetailResponse {
    error: boolean;
    message: string;
    event: Event;
  }