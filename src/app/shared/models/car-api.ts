/**
 * Shapes of the CarRentProject backend (`/openapi/v1.json`, tag "Car").
 * Kept apart from the UI model (`ICarData`) so backend changes stay in one mapper.
 */

/** The API sends the enum name ("Automatic" / "Manual"), not the number the schema mentions. */
export type SteeringType = 'Automatic' | 'Manual';

/** GET /api/Car/cards item: the light version used for car cards. */
export interface ICarCardResponse {
  id: number;
  name: string;
  carType: string;
  imageUrl: string | null;
  fuelCapacityLiters: number;
  steering: SteeringType;
  capacity: number;
  pricePerDay: number;
  originalPricePerDay: number | null;
  isAvailable: boolean;
}

/** GET /api/Car and GET /api/Car/{id}: the full car. */
export interface ICarResponse {
  id: number;
  brand: string;
  model: string;
  year: number;
  description: string;
  carTypeId: number;
  carType: string;
  capacity: number;
  steering: SteeringType;
  fuelCapacityLiters: number;
  pricePerDay: number;
  originalPricePerDay: number | null;
  isAvailable: boolean;
  mainImageUrl: string | null;
  imageUrls: string[];
  averageRating: number | null;
  reviewCount: number;
  /** ISO date-time */
  createdAt: string;
}

/** Body of POST /api/Car and PUT /api/Car/{id}. */
export interface ICarRequest {
  brand: string;
  model: string;
  year?: number;
  description?: string;
  carTypeId?: number;
  capacity?: number;
  steering?: SteeringType;
  fuelCapacityLiters?: number;
  pricePerDay?: number;
  originalPricePerDay?: number | null;
  isAvailable?: boolean;
}

/** Query of GET /api/Car/cards. Every field is optional; empty ones are left out of the URL. */
export interface ICarCardsQuery {
  carTypeIds?: number[];
  capacities?: number[];
  maxPrice?: number;
  search?: string;
  onlyAvailable?: boolean;
  sortBy?: string;
  /** 1–100 */
  take?: number;
}

/** GET /api/CarType item. */
export interface ICarTypeResponse {
  id: number;
  name: string;
}
