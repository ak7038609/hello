import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../firebase';
import useAuthStore from '../store';
import { FcGoogle } from "react-icons/fc";
import styles from './SignIn.module.css';

const SignIn = () => {
  const setUser = useAuthStore((state) => state.setUser);

  const handleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
    } catch (error) {
      console.error('Error signing in with Google:', error);
    }
  };

  return (
    <div className={styles.signInContainer}>
      <div className={styles.signInBox}>
        <h1 className={styles.title}>Welcome Back, Operator</h1>
        <p className={styles.subtitle}>Sign in to access your dashboard.</p>
        <button onClick={handleSignIn} className={styles.googleButton}>
          <FcGoogle className={styles.googleIcon} />
          <span>Sign in with Google</span>
        </button>
      </div>
    </div>
  );
};

export default SignIn;