import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LentItem, loadItems, saveItems } from '../../lib/itemsStorage';

type FilterType = 'all' | 'lent';

const formatDaysAgo = (dateStr: string) => {
  const itemTime = new Date(dateStr).getTime();
  const now = Date.now();
  const diffDays =
    Math.floor((now - itemTime) / (1000 * 60 * 60 * 24)) || 0;

  if (diffDays <= 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  return `${diffDays} days ago`;
};

export default function Home() {
  const router = useRouter();
  const [items, setItems] = useState<LentItem[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  // Load items from storage when screen mounts
  useEffect(() => {
    const load = async () => {
      const data = await loadItems();
      setItems(data);
    };
    load();
  }, []);

  const toggleReturned = async (id: string) => {
    const updated = items.map((item) =>
      item.id === id ? { ...item, returned: !item.returned } : item
    );
    setItems(updated);
    await saveItems(updated);
  };

  const deleteItem = async (id: string) => {
    const filtered = items.filter((item) => item.id !== id);
    setItems(filtered);
    await saveItems(filtered);
  };

  const confirmDelete = (item: LentItem) => {
    // small haptic on long-press
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    Alert.alert(
      'Delete item',
      `Remove "${item.item}" for ${item.borrower}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteItem(item.id),
        },
      ]
    );
  };

  const clearAll = () => {
    if (items.length === 0) return;

    Alert.alert(
      'Clear all?',
      'This will remove all items from the list.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            setItems([]);
            await saveItems([]);
          },
        },
      ]
    );
  };

  // Stats
  const stillBorrowed = items.filter((i) => !i.returned);
  const totalActiveValue = stillBorrowed.reduce(
    (sum, item) => sum + (item.value || 0),
    0
  );
  const formattedTotalActiveValue =
    totalActiveValue === 0
      ? '—'
      : totalActiveValue.toLocaleString('he-IL');

  // Filtered list
  const dataToShow =
    filter === 'lent' ? stillBorrowed : items;

  const renderItem = ({ item }: { item: LentItem }) => {
    const daysLabel = formatDaysAgo(item.date);

    return (
      <Pressable
        onPress={() => toggleReturned(item.id)}
        onLongPress={() => confirmDelete(item)}
        style={({ pressed }) => [
          styles.card,
          pressed && styles.cardPressed,
        ]}
      >
        <View style={{ flex: 1 }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <Text style={styles.itemName}>{item.item}</Text>
            {item.value != null && (
              <Text style={styles.valueText}>₪{item.value}</Text>
            )}
          </View>

          <Text style={styles.sub}>
            To {item.borrower} • {daysLabel}
          </Text>
        </View>

        <View
          style={[
            styles.badge,
            item.returned ? styles.badgeReturned : styles.badgeLent,
          ]}
        >
          <Text style={styles.badgeText}>
            {item.returned ? 'RETURNED' : 'LENT'}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
     <View style={styles.headerRow}>
  <View style={{ flex: 1 }}>
    <Text style={styles.logo}>KeepUp</Text>
    <Text style={styles.subtitle}>Tap to toggle, long-press to delete.</Text>
  </View>

  <View style={styles.rightHeader}>
    <TouchableOpacity onPress={() => router.push('/premium')}>
      <Text style={styles.premiumText}>⭐ Premium</Text>
    </TouchableOpacity>

    {items.length > 0 && (
      <TouchableOpacity onPress={clearAll}>
        <Text style={styles.clearAllAligned}>Clear all</Text>
      </TouchableOpacity>
    )}
  </View>
</View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Still borrowed</Text>
            <Text style={styles.statValue}>
              {stillBorrowed.length}
            </Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Total value (₪)</Text>
            <Text style={styles.statValue}>
              {formattedTotalActiveValue}
            </Text>
          </View>
        </View>

        {/* Filter buttons */}
        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[
              styles.filterButton,
              filter === 'all' && styles.filterButtonActive,
            ]}
            onPress={() => setFilter('all')}
          >
            <Text
              style={[
                styles.filterText,
                filter === 'all' && styles.filterTextActive,
              ]}
            >
              All
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterButton,
              filter === 'lent' && styles.filterButtonActive,
            ]}
            onPress={() => setFilter('lent')}
          >
            <Text
              style={[
                styles.filterText,
                filter === 'lent' && styles.filterTextActive,
              ]}
            >
              Still borrowed
            </Text>
          </TouchableOpacity>
        </View>

        {/* Centered List title + divider */}
        <Text style={styles.listTitle}>List</Text>
        <View style={styles.listDivider} />
      </View>

      <FlatList
        data={dataToShow}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={
          dataToShow.length === 0
            ? styles.emptyContainer
            : styles.listContainer
        }
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>
            {items.length === 0
              ? 'Nothing here yet. Add the first thing you lent 👕'
              : filter === 'lent'
              ? 'Everything is back home. No one owes you anything 😎'
              : 'No items match this view.'}
          </Text>
        )}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/add')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#050816',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: '#050816',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  logo: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 4,
  },
  clearText: {
    color: '#F97316',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#111827',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  statLabel: {
    color: '#9CA3AF',
    fontSize: 11,
  },
  statValue: {
    color: '#F9FAFB',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },
  filterRow: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 8,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#374151',
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: '#6366F1',
    borderColor: '#6366F1',
  },
  filterText: {
    color: '#9CA3AF',
    fontSize: 13,
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#F9FAFB',
  },
  listTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 20,
  },
  listDivider: {
    height: 1,
    backgroundColor: '#1F2933',
    marginTop: 8,
    marginHorizontal: 16,
    opacity: 0.6,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 80,
  },
  emptyContainer: {
    flexGrow: 1,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: '#111827',
  },
  cardPressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.9,
  },
  itemName: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  valueText: {
    color: '#E5E7EB',
    fontSize: 13,
    fontWeight: '600',
  },
  sub: {
    color: '#9CA3AF',
    fontSize: 13,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginLeft: 10,
  },
  badgeLent: {
    backgroundColor: '#F97316',
  },
  badgeReturned: {
    backgroundColor: '#22C55E',
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
  },
  emptyText: {
    color: '#9CA3AF',
    fontSize: 14,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#6366F1',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  fabText: {
    color: '#ffffff',
    fontSize: 30,
    lineHeight: 32,
    fontWeight: '600',
  },
  premiumText: {
  color: '#FBBF24',
  fontSize: 13,
  fontWeight: '600',
},
rightHeader: {
  justifyContent: 'center', // vertically centers the Premium+Clear
  alignItems: 'flex-end',
  gap: 4,
},

clearAllAligned: {
  color: '#F97316',
  fontSize: 13,
  marginTop: -2,      // perfect optical alignment
  fontWeight: '600',
},


});
