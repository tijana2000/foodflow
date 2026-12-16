import { useEffect, useState } from 'react';
import RestaurantCard from '../../components/RestaurantCard/RestaurantCard';
import { fetchRestaurants } from '../../services/RestaurantApi';
import type { Restaurant } from '../../types/restaurantTypes';
import styles from './RestaurantsPage.module.scss';

const RestaurantsPage = () => {

    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    useEffect(() => {
        fetchRestaurants().then(setRestaurants);
    }, []);

    return (
        <main className={styles.container}>
            <h1>Restaurants</h1>
            <div className={styles.grid}>

                {restaurants.map((restaurant) => (
                    <RestaurantCard key={restaurant.id} restaurant={restaurant} />))}
            </div>
        </main>

    );

};

export default RestaurantsPage;
