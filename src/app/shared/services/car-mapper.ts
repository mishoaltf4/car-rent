import { ICarCardResponse, ICarResponse } from '../models/car-api';
import { ICarData } from '../models/car';

/** The only place that knows both the backend shapes and the UI model. */
export function fromCard(card: ICarCardResponse): ICarData {
  return {
    id: String(card.id),
    name: card.name,
    type: card.carType,
    liter: card.fuelCapacityLiters,
    transmisionType: card.steering,
    seats: card.capacity,
    price: card.pricePerDay,
    originalPrice: card.originalPricePerDay ?? undefined,
    image: card.imageUrl ?? undefined,
    available: card.isAvailable,
  };
}

export function fromCar(car: ICarResponse): ICarData {
  return {
    id: String(car.id),
    name: `${car.brand} ${car.model}`,
    type: car.carType,
    liter: car.fuelCapacityLiters,
    transmisionType: car.steering,
    seats: car.capacity,
    price: car.pricePerDay,
    originalPrice: car.originalPricePerDay ?? undefined,
    image: car.mainImageUrl ?? undefined,
    // the main photo is already the hero; keep only the extra ones as thumbnails
    gallery: car.imageUrls.filter((url) => url !== car.mainImageUrl),
    description: car.description || undefined,
    rating: car.averageRating ?? undefined,
    reviewCount: car.reviewCount,
    available: car.isAvailable,
  };
}
