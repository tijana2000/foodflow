import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import HomePage from '../views/HomePage';
import LoginPage from '../views/auth/LoginPage';
import RegisterPage from '../views/auth/RegisterPage';
import RestaurantsPage from '../views/restaurants/RestaurantsPage';
import RestaurantDetailsPage from '../views/restaurants/RestaurantDetailsPage';

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path={ROUTES.HOME} element={<HomePage />} />
                <Route path={ROUTES.LOGIN} element={<LoginPage />} />
                <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
                <Route path={ROUTES.RESTAURANTS} element={<RestaurantsPage />} />
                <Route path={ROUTES.RESTAURANT_DETAILS} element={<RestaurantDetailsPage />} />
            </Routes>
        </BrowserRouter>
    );
};
export default AppRoutes;