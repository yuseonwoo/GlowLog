import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

export default function ProductDetailScreen({ route, navigation }: Props) {
  const { product } = route.params;

  const getStatusText = (status: string) => {
    if (status === 'good') return '좋음';
    if (status === 'caution') return '주의';
    return '나쁨';
  };

  const getStatusStyle = (status: string) => {
    if (status === 'good') return styles.good;
    if (status === 'caution') return styles.caution;
    return styles.bad;
  };

  const [isSaved, setIsSaved] = useState(false);

  // 관심제품 저장/삭제
  const toggleSave = async () => {
    try {
      const saved = await AsyncStorage.getItem('savedProducts');
      let savedProducts = saved ? JSON.parse(saved) : [];

      if (isSaved) {
        // 삭제
        savedProducts = savedProducts.filter(
          (item: any) => String(item.id) !== String(product.id),
        );
      } else {
        // 중복 방지 후 추가
        const exists = savedProducts.some(
          (item: any) => String(item.id) === String(product.id),
        );

        if (!exists) {
          savedProducts.push(product);
        }
      }

      await AsyncStorage.setItem(
        'savedProducts',
        JSON.stringify(savedProducts),
      );

      setIsSaved(!isSaved);
    } catch (e) {
      console.log('저장오류 : ', e);
    }
  };

  // 처음 진입 시 저장 상태 확인
  useEffect(() => {
    const checkSaved = async () => {
      const saved = await AsyncStorage.getItem('savedProducts');
      const savedProducts = saved ? JSON.parse(saved) : [];

      const exists = savedProducts.some(
        (item: any) => String(item.id) === String(product.id),
      );

      setIsSaved(exists);
    };

    checkSaved();
  }, [product.id]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.productHeader}>
        <View style={styles.headerTop}>
          <Text style={styles.productName}>{product.name}</Text>

          <TouchableOpacity onPress={toggleSave}>
            <Text style={{ fontSize: 24 }}>{isSaved ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.productSubText}>성분 분석 결과</Text>
      </View>

      <FlatList
        data={product.ingredients}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.ingredientRow}
            onPress={() =>
              navigation.navigate('IngredientDetail', {
                name: item.name,
                status: item.status,
                description: item.description,
              })
            }
          >
            <Text style={styles.ingredientName}>{item.name}</Text>
            <Text style={[styles.badge, getStatusStyle(item.status)]}>
              {getStatusText(item.status)}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },

  productHeader: {
    backgroundColor: '#f5f5f5',
    padding: 18,
    borderRadius: 12,
    marginBottom: 16,
  },

  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  productSubText: {
    fontSize: 14,
    color: '#666',
  },

  ingredientRow: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  ingredientName: {
    fontSize: 15,
    color: '#333',
  },

  badge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 'bold',
  },

  good: {
    backgroundColor: '#dff5e5',
    color: '#238636',
  },

  caution: {
    backgroundColor: '#fff1cc',
    color: '#9a6700',
  },

  bad: {
    backgroundColor: '#ffe0e0',
    color: '#d1242f',
  },

  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
