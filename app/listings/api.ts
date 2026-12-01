import { apiFetch } from "../api";

export type Listing = {
  id: string;
  title: string;
  description: string;
  country: string;
  city: string;
  address1: string;
  address2: string;
  zip: string;
  price: string;
  currency: string;
  ownerId: string;
  offerId: string | null;
  createdAt: string;
  updatedAt: string;
};

export function getListings(): Promise<Listing[]> {
  return apiFetch<Listing[]>("/listings");
}

export function getListing(id: string): Promise<Listing> {
  return apiFetch<Listing>(`/listings/${id}`);
}
