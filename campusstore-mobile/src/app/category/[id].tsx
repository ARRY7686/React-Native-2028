import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <View style={styles.content}>
          <Text style={styles.heading}>{category.name}</Text>
          <Text style={styles.subText}>Category ID: {category.id}</Text>
          <Text style={styles.placeholder}>Products coming next!</Text>
        </View>
      ) : (
        <View style={styles.content}>
          <Text style={styles.heading}>Category not found</Text>
          <Text style={styles.subText}>
            No category matches ID &quot;{id}&quot;. Go back to Home and pick one.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  subText: {
    marginTop: 8,
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
  },
  placeholder: {
    marginTop: 16,
    fontSize: 16,
    color: '#1E3A8A',
  },
});
