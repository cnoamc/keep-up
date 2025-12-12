// app/PremiumProvider.tsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from 'react';

type PremiumContextValue = {
  isPremium: boolean;
  loading: boolean;
  setPremium: (value: boolean) => Promise<void>;
};

const PremiumContext = createContext<PremiumContextValue | undefined>(
  undefined
);

const STORAGE_KEY = 'keepup_premium_v1';

export const PremiumProvider = ({ children }: { children: ReactNode }) => {
  const [isPremium, setIsPremium] = useState(false);
  const [loading, setLoading] = useState(true);

  // load from storage
  useEffect(() => {
    const load = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved === 'true') {
          setIsPremium(true);
        }
      } catch (e) {
        console.log('Failed to load premium state', e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const setPremium = async (value: boolean) => {
    try {
      setIsPremium(value);
      await AsyncStorage.setItem(STORAGE_KEY, value ? 'true' : 'false');
    } catch (e) {
      console.log('Failed to save premium state', e);
    }
  };

  return (
    <PremiumContext.Provider value={{ isPremium, loading, setPremium }}>
      {children}
    </PremiumContext.Provider>
  );
};

export const usePremium = () => {
  const ctx = useContext(PremiumContext);
  if (!ctx) {
    throw new Error('usePremium must be used inside PremiumProvider');
  }
  return ctx;
};
