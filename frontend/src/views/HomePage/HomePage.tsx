import heroImage from '../../assets/food-hero.jpg';

import { useNavigate } from 'react-router-dom';

import { ROUTES } from '../../constants/routes';

import styles from './HomePage.module.scss';

const HomePage = () => {

    const navigate = useNavigate();

    return (
        <main

            className={styles.homePage}

            style={{ backgroundImage: `url(${heroImage})` }}
        >
            <section className={styles.formCard}>
                <h1>Create an account</h1>
                <p>Sign up with valid email and password.</p>
                <form className={styles.form}>
                    <input type="text" placeholder="Username" />
                    <input type="email" placeholder="Email" />
                    <input type="password" placeholder="Password" />
                    <input type="password" placeholder="Confirm Password" />
                    <button 
                         type="button" 
                         className={styles.primaryButton}
                         onClick={() => navigate(ROUTES.REGISTER)}
                         >

                        Sign Up
                    </button>
                </form>
                <div className={styles.divider}>
                    <span />
                    <p>or sign up with</p>
                    <span />
                </div>
                <button type="button" className={styles.socialButton}>
                    <span className={styles.googleLogo}>G</span>
                    Sign up with Google
                </button>
                <button type="button" className={styles.socialButton}>
                <span className ={styles.facebookLogo}>f</span>
                    Sign up with Facebook
                </button>
                <p className={styles.loginText}>

                    Already have an account?{' '}
                    <button type="button" onClick={() => navigate(ROUTES.LOGIN)}>

                        Login
                    </button>
                </p>
            </section>
        </main>

    );

};

export default HomePage;
