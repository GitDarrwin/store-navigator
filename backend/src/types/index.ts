export interface StoreLayout {
  id: string;
  name: string;
  width: number;
  height: number;
  imageUrl?: string;
  aisles: Aisle[];
  entrance: Position;
  exit: Position;
  createdAt: Date;
}

export interface Aisle {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Position {
  x: number;
  y: number;
}

export interface StoreItem {
  id: string;
  name: string;
  category: string;
  aisle: string;
  position: Position;
  shelf?: number;
}

export interface Customer {
  id: string;
  sessionId: string;
  enteredAt: Date;
  exitedAt?: Date;
  isActive: boolean;
}

export interface ShoppingList {
  id: string;
  items: string[];
  createdAt: Date;
}

export interface RoutePoint {
  itemName: string;
  position: Position;
  aisle: string;
  order: number;
}

export interface OptimizedRoute {
  id: string;
  shoppingListId: string;
  points: RoutePoint[];
  totalDistance: number;
  estimatedTime: number;
}
