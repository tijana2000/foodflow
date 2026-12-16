export interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    category: string;
}

export interface Restaurant {
    id: number;
    name: string;
    description: string;
    imageUrl: string;
    deliveryTime: number;
    rating: number;
    menuItems: MenuItem[];
}