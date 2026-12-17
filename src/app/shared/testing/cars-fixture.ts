import { ICarCardResponse, ICarResponse, ICarTypeResponse } from '../models/car-api';

/** Test-only backend responses (the real data lives in the backend). */
const card = (
  id: number,
  name: string,
  carType: string,
  capacity: number,
  pricePerDay: number,
): ICarCardResponse => ({
  id,
  name,
  carType,
  capacity,
  pricePerDay,
  imageUrl: null,
  fuelCapacityLiters: 70,
  steering: 'Manual',
  originalPricePerDay: null,
  isAvailable: true,
});

export const CARDS: ICarCardResponse[] = [
  card(1, 'Koenigsegg', 'Sport', 2, 99),
  card(2, 'Nissan GT - R', 'Sport', 2, 80),
  card(3, 'Rolls - Royce', 'Sedan', 4, 96),
  card(4, 'All New Rush', 'SUV', 6, 72),
  card(5, 'CR - V', 'SUV', 6, 80),
  card(6, 'All New Terios', 'SUV', 6, 74),
  card(7, 'MG ZX Exclusive', 'Hatchback', 4, 76),
  card(8, 'New MG ZS', 'SUV', 6, 80),
  card(9, 'MG ZX Excite', 'Hatchback', 4, 74),
  card(10, 'Toyota Prius', 'Hatchback', 4, 60),
  card(11, 'BMW X5', 'SUV', 6, 150),
  card(12, 'Porsche 911', 'Sport', 2, 180),
];

/** Car type ids as the backend numbers them. */
export const TYPE_IDS: Record<string, number> = { Sport: 1, SUV: 2, Sedan: 4, Hatchback: 6 };

/** GET /api/CarType */
export const CAR_TYPES: ICarTypeResponse[] = Object.entries(TYPE_IDS).map(([name, id]) => ({
  id,
  name,
}));

/** GET /api/Car for the same cars. */
export const CATALOG: ICarResponse[] = CARDS.map((c) => ({
  id: c.id,
  brand: c.name,
  model: '',
  year: 2022,
  description: '',
  carTypeId: TYPE_IDS[c.carType],
  carType: c.carType,
  capacity: c.capacity,
  steering: c.steering,
  fuelCapacityLiters: c.fuelCapacityLiters,
  pricePerDay: c.pricePerDay,
  originalPricePerDay: c.originalPricePerDay,
  isAvailable: c.isAvailable,
  mainImageUrl: null,
  imageUrls: [],
  averageRating: null,
  reviewCount: 0,
  createdAt: '2026-12-15T00:00:00',
}));

export const NISSAN: ICarResponse = {
  id: 2,
  brand: 'Nissan',
  model: 'GT - R',
  year: 2022,
  description: 'NISMO has become the embodiment of Nissan outstanding performance.',
  carTypeId: 1,
  carType: 'Sport',
  capacity: 2,
  steering: 'Manual',
  fuelCapacityLiters: 80,
  pricePerDay: 80,
  originalPricePerDay: 100,
  isAvailable: true,
  mainImageUrl: '/images/cars/nissan-gt-r.png',
  imageUrls: [
    '/images/cars/nissan-gt-r.png',
    '/images/detail/interior-1.png',
    '/images/detail/interior-2.png',
  ],
  averageRating: 4.5,
  reviewCount: 2,
  createdAt: '2026-12-15T00:00:00',
};
