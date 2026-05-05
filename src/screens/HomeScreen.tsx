import React, { useState } from 'react';
import {
  SafeAreaView,
  TextInput,
  FlatList,
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Button,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import { products } from '../data/products';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;
type FilterType = 'all' | 'good' | 'caution' | 'bad';

export default function HomeScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [result, setResult] = useState(products);
  const [filterType, setFilterType] = useState<FilterType>('all');

  const filterProducts = (keywordText: string, selectedFilter: FilterType) => {
    const keyword = keywordText.replace(/\s/g, '').toLowerCase();

    const filtered = products.filter(product => {
      const productName = product.name.replace(/\s/g, '').toLowerCase();

      const productMatch = productName.includes(keyword);

      const ingredientMatch = product.ingredients.some(ingredient =>
        ingredient.name.replace(/\s/g, '').toLowerCase().includes(keyword),
      );

      const keywordMatch = productMatch || ingredientMatch;

      const filterMatch =
        selectedFilter === 'all' ||
        product.ingredients.some(
          ingredient => ingredient.status === selectedFilter,
        );
      return keywordMatch || filterMatch;
    });

    setResult(filtered);
  };

  const handleSearch = () => {
    const keyword = search.replace(/\s/g, '').toLowerCase();

    const filtered = products.filter(p => {
      const productMatch = p.name.replace(/\s/g, '').includes(keyword);

      const ingredientMatch = p.ingredients.some(i =>
        i.name.replace(/\s/g, '').includes(keyword),
      );

      return productMatch || ingredientMatch;
    });

    setResult(filtered);
  };

  const handleChangeSearch = (text: string) => {
    setSearch(text);

    const keyword = text.replace(/\s/g, '').toLowerCase();

    const filtered = products.filter(p => {
      const productName = p.name.replace(/\g/g, '').toLowerCase();
      const productMatch = productName.includes(keyword);

      const ingredientMatch = p.ingredients.some(i =>
        i.name.replace(/\s/g, '').toLowerCase().includes(keyword),
      );

      return productMatch || ingredientMatch;
    });

    setResult(filtered);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchRow}>
        <TextInput
          placeholder="제품명을 입력하세요"
          value={search}
          onChangeText={handleChangeSearch}
          style={styles.input}
          onSubmitEditing={handleSearch}
        />

        <TouchableOpacity onPress={handleSearch} style={styles.button}>
          <Text style={styles.icon}>🔍</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={result}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => {
          const goodCount = item.ingredients.filter(
            i => i.status === 'good',
          ).length;
          const cautionCount = item.ingredients.filter(
            i => i.status === 'caution',
          ).length;
          const badCount = item.ingredients.filter(
            i => i.status === 'bad',
          ).length;

          return (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate('ProductDetail', {
                  product: item,
                })
              }
            >
              <Text style={styles.title}>{item.name}</Text>

              <Text style={styles.summary}>
                🟢 {goodCount} 🟠 {cautionCount} 🔴 {badCount}
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      <Button
        title="저장한 제품 보기"
        onPress={() => navigation.navigate('Saved')}
      />

      {result.length === 0 && (
        <Text style={styles.emptyText}>검색 결과가 없습니다 😢</Text>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },

  searchRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
  },

  button: {
    marginLeft: 8,
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderRadius: 8,
  },

  icon: {
    color: '#333',
    fontSize: 18,
  },

  card: {
    backgroundColor: '#f5f5f5',
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  summary: {
    fontSize: 13,
    color: '#555',
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#777',
  },
});
