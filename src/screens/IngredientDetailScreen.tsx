import React from 'react';
import { SafeAreaView, Text, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'IngredientDetail'>;

export default function IngredientDetailScreen({ route }: Props) {
  const { name, status, description } = route.params;

  const getStatusText = () => {
    if (status === 'good') return '좋음';
    if (status === 'caution') return '주의';
    return '나쁨';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.status}>{getStatusText()}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  status: {
    fontSize: 14,
    marginBottom: 16,
    color: '#555',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333',
  },
});
