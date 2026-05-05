import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';

type Product = {
  id: number;
  name: string;
  ingredients: {
    name: string;
    status: string;
    description: string;
  }[];
};

type Navigation = NativeStackNavigationProp<RootStackParamList>;

const SavedScreen = () => {
  const [savedList, setSavedList] = useState<Product[]>([]);
  const navigation = useNavigation<Navigation>();

  // 저장 목록 불러오기
  const loadSaved = async () => {
    const data = await AsyncStorage.getItem('savedProducts');

    if (data) {
      const parsed: Product[] = JSON.parse(data);
      setSavedList(parsed);
    } else {
      setSavedList([]);
    }
  };

  // 화면에 들어올 때마다 최신 저장 목록 다시 불러오기
  useFocusEffect(
    useCallback(() => {
      loadSaved();
    }, []),
  );

  // 저장목록에서 하트 해제
  const removeSaved = async (productId: number) => {
    const filteredList = savedList.filter(
      item => String(item.id) !== String(productId),
    );

    setSavedList(filteredList);

    await AsyncStorage.setItem('savedProducts', JSON.stringify(filteredList));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>저장한 제품</Text>

      {savedList.length === 0 ? (
        <Text style={styles.emptyText}>아직 저장한 제품이 없습니다.</Text>
      ) : (
        <FlatList
          data={savedList}
          keyExtractor={item => String(item.id)}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate('ProductDetail', {
                  product: item,
                })
              }
            >
              <View>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.subText}>
                  성분 {item.ingredients.length}개
                </Text>
              </View>

              <TouchableOpacity onPress={() => removeSaved(item.id)}>
                <Text style={styles.heart}>❤️</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

export default SavedScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  emptyText: {
    fontSize: 16,
    color: '#888',
  },

  card: {
    backgroundColor: '#f8f8f8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },

  subText: {
    marginTop: 6,
    fontSize: 13,
    color: '#666',
  },

  heart: {
    fontSize: 24,
  },
});
