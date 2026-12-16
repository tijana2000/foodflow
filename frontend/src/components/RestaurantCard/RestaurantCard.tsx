import type { Restaurant } from "../../types/restaurantTypes";
import styles from './RestaurantCard.module.scss';
import { useNavigate } from "react-router-dom";

interface RestaurantCardProps {
    restaurant : Restaurant;
}

const RestaurantCard = ({ restaurant} : RestaurantCardProps) => {
    const navigate = useNavigate();
    return (
        <article className={styles.card} onClick={() => navigate(`/restaurants/${restaurant.id}`)}>
            <img
                src={restaurant.imageUrl}
                alt={restaurant.name}
                className={styles.image}
                />

                <div className={styles.content}>
                    <h3>{restaurant.name}</h3>

                    <p>{restaurant.description}</p>
                    <div className={styles.info}>
                        <span>{restaurant.deliveryTime} min</span>
                        <span>{restaurant.rating}</span>
                    </div>

                </div>
        </article>
    );
};
export default RestaurantCard;