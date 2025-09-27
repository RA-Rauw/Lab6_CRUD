import { useState, useEffect } from 'react';
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  onSnapshot 
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  createdAt: Date;
}

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'users'),
      (snapshot) => {
        const usersData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as User[];
        setUsers(usersData);
        setLoading(false);
      },
      (error) => {
        setError(error.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const createUser = async (userData: Omit<User, 'id'>) => {
    try {
      setLoading(true);
      await addDoc(collection(db, 'users'), {
        ...userData,
        createdAt: new Date()
      });
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error creating user');
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (id: string, userData: Partial<Omit<User, 'id'>>) => {
    try {
      setLoading(true);
      const userRef = doc(db, 'users', id);
      await updateDoc(userRef, userData);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error updating user');
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id: string) => {
    try {
      setLoading(true);
      await deleteDoc(doc(db, 'users', id));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error deleting user');
    } finally {
      setLoading(false);
    }
  };

  return {
    users,
    loading,
    error,
    createUser,
    updateUser,
    deleteUser
  };
};