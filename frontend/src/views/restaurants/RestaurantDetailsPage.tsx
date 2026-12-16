import { useNavigate, useParams } from 'react-router-dom';
import { restaurantsMocks } from '../../mocks/restaurantMocks';
import styles from './RestaurantDetailsPage.module.scss';
import MenuItemCard from '../../components/MenuItemCard';

const RestaurantDetailsPage = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const restaurant = restaurantsMocks.find(
        (restaurant) => restaurant.id === Number(id)
    );

    if (!restaurant) {
        return <h1>Restaurant not found</h1>;
    }

    return (
        <main className={styles.container}>
            <button
                className={styles.backButton}
                onClick={() => navigate('/restaurants')}>
                Back
            </button>
            <img
                className={styles.image}
                src={restaurant.imageUrl}
                alt={restaurant.name}
            />
            <h1>{restaurant.name}</h1>
            <p>{restaurant.description}</p>
            <p>{restaurant.deliveryTime} min</p>
            <p>{restaurant.rating}</p>

            <section>
                <h2>Top deals</h2>
                {restaurant.menuItems.map((item) => (
                    <MenuItemCard
                    key={item.id}
                    item={item} />
                ))}
            </section>

        </main>

    );

};

export default RestaurantDetailsPage;
