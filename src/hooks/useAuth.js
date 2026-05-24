import { useState, useEffect } from 'react';
import { auth, signIn } from '../services/firebase';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        setLoading(false);
      } else {
        signIn()
          .then((u) => {
            setUser(u);
            setLoading(false);
          })
          .catch((err) => {
            console.error('Auth error:', err);
            setLoading(false);
          });
      }
    });
    return unsubscribe;
  }, []);

  return { user, loading };
}
