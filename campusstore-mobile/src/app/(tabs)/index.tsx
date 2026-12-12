import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { BottomTabInset } from '@/constants/theme';
import type { Category } from '@/types/category';
import { supabase } from '../../../utils/supabase';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch categories once when Home mounts.
  useEffect(() => {
    if (!supabase) {
      setError('Supabase is not configured. Add your project URL and publishable key to .env.');
      setLoading(false);
      return;
    }

    let active = true; // ignore the response if the screen unmounted meanwhile
    supabase
      .from('category')
      .select('id,name,image')
      .order('id')
      .then(({ data, error: requestError }) => {
        if (!active) return;
        if (requestError) {
          setError(`Could not load categories: ${requestError.message}`);
        } else {
          setCategories((data ?? []).map((row) => ({ ...row, id: String(row.id) })));
        }
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const clearSearch = () => {
    setSearchQuery('');
  };

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.topRow}>
          <View style={styles.brandContainer}>
            <Text style={styles.brand}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>

          <View style={styles.profileIcon}>
            <Text style={styles.profileEmoji}>🎓</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <View>
            <Text style={styles.locationTitle}>Hostel Block C</Text>
            <Text style={styles.address}>North Campus, Bengaluru</Text>
          </View>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search notebooks, pens, snacks, bottles..."
          placeholderTextColor="#94A3B8"
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
          accessibilityLabel="Search campus items"
        />
        {searchQuery.length > 0 && (
          <Pressable
            onPress={clearSearch}
            accessibilityRole="button"
            accessibilityLabel="Clear search"
          >
            <Text style={styles.clearIcon}>✕</Text>
          </Pressable>
        )}
      </View>

      {searchQuery.trim().length > 0 && (
        <Text style={styles.searchPreview}>Searching for: {searchQuery}</Text>
      )}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionText}>
          Everything you need between lectures, labs and late-night study
          sessions: stationery, snacks, study gear, bottles and room
          essentials, all from your campus store.
        </Text>

        {loading && <Text style={styles.statusText}>Loading categories...</Text>}
        {!loading && !!error && <Text style={styles.errorText}>{error}</Text>}
        {!loading && !error && categories.length === 0 && (
          <Text style={styles.statusText}>No categories available yet.</Text>
        )}

        <View style={styles.categoryGrid}>
          {categories.map((category) => (
            <View key={category.id} style={styles.categoryWrapper}>
              <CategoryCard category={category} onPress={handleCategoryPress} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  header: {
    backgroundColor: '#1E3A8A',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandContainer: {
    flex: 1,
  },
  brand: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  tagline: {
    fontSize: 15,
    color: '#BFDBFE',
    marginTop: 4,
  },
  profileIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileEmoji: {
    fontSize: 22,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
  },
  locationIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  address: {
    fontSize: 13,
    color: '#BFDBFE',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0F172A',
  },
  clearIcon: {
    fontSize: 16,
    color: '#64748B',
    paddingHorizontal: 6,
  },
  searchPreview: {
    marginHorizontal: 16,
    marginTop: 8,
    fontSize: 14,
    color: '#1E3A8A',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: BottomTabInset + 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#475569',
    marginTop: 6,
  },
  statusText: {
    marginTop: 16,
    fontSize: 14,
    color: '#475569',
  },
  errorText: {
    marginTop: 16,
    fontSize: 14,
    color: '#B91C1C',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 20,
    marginTop: 16,
    marginHorizontal: -6,
  },
  categoryWrapper: {
    width: '33.3333%',
    paddingHorizontal: 6,
  },
});
