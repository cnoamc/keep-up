import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { addItem, LentItem } from '../lib/itemsStorage';

export default function AddItem() {
  const router = useRouter();
  const [borrower, setBorrower] = useState('');
  const [item, setItem] = useState('');
  const [value, setValue] = useState(''); // NEW

  const save = async () => {
    if (!borrower || !item) {
      Alert.alert('Missing info', 'Please fill borrower and item.');
      return;
    }

    const numericValue =
      value.trim().length > 0 ? Number(value) : null;

    const newItem: LentItem = {
      id: Date.now().toString(),
      borrower,
      item,
      date: new Date().toISOString().slice(0, 10),
      returned: false,
      value: isNaN(numericValue as number) ? null : numericValue,
    };

    await addItem(newItem);
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Borrower Name</Text>
      <TextInput
        style={styles.input}
        value={borrower}
        onChangeText={setBorrower}
        placeholder="Who took it?"
        placeholderTextColor="#6B7280"
      />

      <Text style={styles.label}>Item</Text>
      <TextInput
        style={styles.input}
        value={item}
        onChangeText={setItem}
        placeholder="Hoodie, charger…"
        placeholderTextColor="#6B7280"
      />

      <Text style={styles.label}>Value (₪, optional)</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={setValue}
        placeholder="e.g. 200"
        placeholderTextColor="#6B7280"
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Save Item</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.cancelButton]}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#050816',
  },
  label: {
    color: '#E5E7EB',
    fontSize: 15,
    marginTop: 20,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#111827',
    color: '#fff',
    padding: 14,
    borderRadius: 10,
  },
  button: {
    backgroundColor: '#6366F1',
    padding: 14,
    borderRadius: 10,
    marginTop: 30,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#374151',
    marginTop: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
