/** What the UI shows for a car. Built from the backend's responses in `car-mapper.ts`. */
export interface ICarData {
  /** Backend id as a string, used in /cars/:id */
  id: string;
  name: string;
  type: string;
  liter: number;
  transmisionType: string;
  seats: number;
  price: number;
  /** Price before discount, shown struck through */
  originalPrice?: number;
  image?: string;
  /** Extra photos shown as gallery thumbnails on the detail page */
  gallery?: string[];
  description?: string;
  /** 0–5, missing while nobody has rated the car */
  rating?: number;
  reviewCount?: number;
  available?: boolean;
}
