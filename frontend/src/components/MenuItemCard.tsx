import type { MenuItem } from '../types/restaurantTypes';
import styles from './MenuItemCard.module.scss';

interface Props {

    item: MenuItem;

}

const MenuItemCard = ({ item }: Props) => {

    return (
        <div className={styles.card}>
            <img src={item.imageUrl} alt={item.name} />
            <div className={styles.info}>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
            </div>
            <div className={styles.actions}>
                <span>{item.price} RSD</span>
                <button>+</button>
            </div>
        </div>

    );

};

export default MenuItemCard;
