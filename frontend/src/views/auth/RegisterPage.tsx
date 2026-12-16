import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../../services/authService';
import { getErrorMessage } from '../../services/apiError';
import { setCredentials } from '../../store/authSlice';
import { useAppDispatch } from '../../store/hooks';
import { ROUTES } from '../../constants/routes';
import type { RegistrationRequest } from '../../types/authTypes';
import heroImage from '../../assets/food-hero.jpg';
import styles from '../HomePage/HomePage.module.scss';

const RegisterPage = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [formData, setFormData] = useState<RegistrationRequest>({
        fullName: '',
        email: '',
        password: '',
        role: 'CUSTOMER',
    });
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
            await registerUser(formData);
            const response = await loginUser({
                email: formData.email,
                password: formData.password,
            });

            dispatch(setCredentials(response));
            navigate(ROUTES.RESTAURANTS);
        } catch (error) {
            setErrorMessage(getErrorMessage(error, 'Registration failed. Please try again.'));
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
                <h1>Create an account</h1>
                <p>Sign up with your valid email and password.</p>
                <form onSubmit={handleSubmit} className={styles.form}>
                    <input name="fullName" required placeholder="Full name" value={formData.fullName} onChange={handleChange} />
                    <input name="email" type="email" required placeholder="Email" value={formData.email} onChange={handleChange} />
                    <input name="password" placeholder="Password" type="password" required minLength={8} maxLength={72} value={formData.password} onChange={handleChange} />
                    

                    {errorMessage && <p>{errorMessage}</p>}
                    <button type="submit" disabled={isLoading} className={styles.primaryButton}>

                        {isLoading ? 'Creating account...' : 'Create account'}
                    </button>
                </form>
            </section>
        </main>

    );

};
export default RegisterPage;