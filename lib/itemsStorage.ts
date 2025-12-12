import AsyncStorage from '@react-native-async-storage/async-storage';

export type LentItem = {
  id: string;
  borrower: string;
  item: string;
  date: string;      // YYYY-MM-DD
  returned: boolean;
  value?: number | null; // NEW
};

const STORAGE_KEY = 'KEEPUP_ITEMS';

export async function loadItems(): Promise<LentItem[]> {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    if (!json) return [];
    return JSON.parse(json) as LentItem[];
  } catch (e) {
    console.warn('Failed to load items', e);
    return [];
  }
}

export async function saveItems(items: LentItem[]): Promise<void> {
  try {
    const json = JSON.stringify(items);
    await AsyncStorage.setItem(STORAGE_KEY, json);
  } catch (e) {
    console.warn('Failed to save items', e);
  }
}

export async function addItem(item: LentItem): Promise<void> {
  const current = await loadItems();
  await saveItems([item, ...current]);
}
