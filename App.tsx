import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import IngredientDetailScreen from './src/screens/IngredientDetailScreen';
import SavedScreen from './src/screens/SavedScreen';
export type RootStackParamList = {
  Home: undefined;
  ProductDetail: {
    product: {
      id: number;
      name: string;
      ingredients: {
        name: string;
        status: string;
        description: string;
      }[];
    };
  };
  IngredientDetail: {
    name: string;
    status: string;
    description: string;
  };
  Saved: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'GlowLog' }}
        />
        <Stack.Screen
          name="ProductDetail"
          component={ProductDetailScreen}
          options={{ title: '제품 상세' }}
        />
        <Stack.Screen
          name="IngredientDetail"
          component={IngredientDetailScreen}
          options={{ title: '성분 상세' }}
        />
        <Stack.Screen
          name="Saved"
          component={SavedScreen}
          options={{ title: '저장한 제품' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
