import React from 'react';
import { Text, View } from 'react-native';
import styles from './styles';
import { Header } from '@/components/header';
import Home from '@/screens/home';

export default function App() {
  return (
    <View style={styles.container}>
      <Header />
      <Home />
    </View>
  );
}
