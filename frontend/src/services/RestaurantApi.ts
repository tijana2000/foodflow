import type { Restaurant } from "../types/restaurantTypes";
import { restaurantsMocks } from "../mocks/restaurantMocks";

export const fetchRestaurants = async () : Promise<Restaurant[]> => {
    return restaurantsMocks;
    
}