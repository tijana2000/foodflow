import type { Restaurant } from "../types/restaurantTypes";

export const restaurantsMocks: Restaurant[] = [
    {
        id: 1,
        name: 'Burger House',
        description: 'Best burgers in town',
        imageUrl:
            'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
        deliveryTime: 25,
        rating: 4.8,
        menuItems: []
    },
    {
        id: 2,
        name: 'Pizza Napoli',
        description: 'Authentic Italian pizza',
        imageUrl:
            'https://images.unsplash.com/photo-1513104890138-7c749659a591',
        deliveryTime: 30,
        rating: 4.6,
        menuItems: []
    },
    {
        id: 3,
        name: 'Sushi Master',
        description: 'Fresh sushi every day',
        imageUrl:
            'https://int.japanesetaste.com/cdn/shop/articles/how-to-make-makizushi-sushi-rolls-japanese-taste_09423a89-43c3-4c23-bcc9-857db5f85236.webp?v=1763449768&width=1440',
        deliveryTime: 45,
        rating: 3.4,
        menuItems: []
    },
    {
        id: 4,
        name: 'Index House',
        description: 'Best index in town',
        imageUrl:
            'https://www.indexhouse.rs/wp-content/uploads/2026/04/1.png',
        deliveryTime: 15,
        rating: 5.0,
        menuItems: []
    },
    {
        id: 5,
        name: 'Burger Bros',
        description: 'Made for the Hungry',
        imageUrl:
            'https://www.vinoifino.rs/img/restoran_nedelje/unosi/foto/vino_restoran_nedelje_burger_house_bros_vinski_magazin_vino_i_fino_image_168_1.jpg',
        deliveryTime: 30,
        rating: 4.7,
        menuItems: []
    },
    {
        id: 6,
        name: 'Tortilla Casa',
        description: 'Taco `bout a good time!',
        imageUrl:
            'https://www.gdecemo.rs/images/company/large/39976776_2252131455071483_5314637603457204224_n%20(1)-7ZLi.jpg',
        deliveryTime: 35,
        rating: 5.0,
        menuItems: [
            {
                id: 1,
                name: 'Crunch beef + Pepsi',
                description: 'Tortilla, nacho cheese, chili con carne',
                price: 1350,
                category: 'Prime week',
                imageUrl: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85'
            },
            {
                id: 2,
                name: 'Pork burrito + Pepsi',
                description: 'Pork burrito + Pepsi can',
                price: 1180,
                category: 'Prime week',
                imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f'
            },
            {
                id: 3,
                name: 'Taquitos 9 pcs + Pepsi',
                description: 'French fries and two sauces',
                price: 1180,
                category: 'Prime week',
                imageUrl: 'https://images.unsplash.com/photo-1562967914-608f82629710'
            }
        ]

    },


];