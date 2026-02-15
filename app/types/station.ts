export interface Station {
  id: string;
  name: string;
  city: string;
  latitude: number;
  longitude: number;
}

export interface ApiResponse {
  stations: Station[];
  error?: string;
}
