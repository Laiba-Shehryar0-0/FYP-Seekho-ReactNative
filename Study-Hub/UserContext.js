import React, {createContext, useState, useContext, useEffect} from 'react';
import {auth} from './firebase';
import {onAuthStateChanged, signOut} from 'firebase/auth';

const UserContext = createContext();

export const UserProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser?.isAnonymous) {
        await signOut(auth);
        setUser(null);
      } else {
        setUser(firebaseUser);
      }
      setAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  return (
    <UserContext.Provider value={{user, setUser, authLoading}}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
