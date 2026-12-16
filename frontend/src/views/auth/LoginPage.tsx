import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../../services/authService';
import { getErrorMessage } from '../../services/apiError';
import { setCredentials } from '../../store/authSlice';
import { useAppDispatch } from '../../store/hooks';
import { ROUTES } from '../../constants/routes';
import type { LoginRequest } from '../../types/authTypes';
import styles from '../HomePage/HomePage.module.scss';
import heroImage from '../../assets/food-hero.jpg';
const LoginPage = () => {
 const navigate = useNavigate();
 const dispatch = useAppDispatch();
 const [formData, setFormData] = useState<LoginRequest>({
   email: '',
   password: '',
 });
 const [isLoading, setIsLoading] = useState(false);
 const [errorMessage, setErrorMessage] = useState('');
 const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
   const { name, value } = event.target;
   setFormData((previousState) => ({
     ...previousState,
     [name]: value,
   }));
 };
 const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
   event.preventDefault();
   setIsLoading(true);
   setErrorMessage('');
   try {
     const response = await loginUser(formData);
     dispatch(setCredentials(response));
     navigate(ROUTES.RESTAURANTS);
   } catch (error) {
     setErrorMessage(getErrorMessage(error, 'Login failed. Please try again.'));
   } finally {
     setIsLoading(false);
   }
 };
return (
<main
   className={styles.homePage}
   style={{ backgroundImage: `url(${heroImage})` }}
>
<section className={styles.formCard}>
<h1>Welcome back</h1>
<p>Login with your email and password.</p>
<form onSubmit={handleSubmit} className={styles.form}>
<input name="email" type="email" required placeholder="Email" value={formData.email} onChange={handleChange} />
<input name="password" placeholder="Password" type="password" required value={formData.password} onChange={handleChange} />
       {errorMessage && <p>{errorMessage}</p>}
<button type="submit" disabled={isLoading} className={styles.primaryButton}>
         {isLoading ? 'Logging in...' : 'Login'}
</button>
</form>
</section>
</main>
);
 
};
export default LoginPage;