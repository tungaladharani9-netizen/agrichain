export interface Listing {
  object_addr: string;
  farmer: string;
  crop_type: string;
  quantity: number;
  quality: string;
  image_uri: string;
  min_bid: number;
  highest_bid: number;
  highest_bidder: string;
  is_fulfilled: boolean;
}

export interface ListingFormData {
  crop_type: string;
  quantity: number;
  quality: string;
  image_uri: string;
  min_bid: number;
}