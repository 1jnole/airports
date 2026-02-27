export interface AirportListItem {
  key: string;
  name: string;
  country: string;
  city: string;
}

export interface AirportDetail extends AirportListItem {
  owner: string;
  build: string;
  image: string;
}
