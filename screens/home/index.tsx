import React from 'react';
import { View, Text } from 'react-native';
import styles from './styles';

const Home: React.FC = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Welcome to the Home Screen!</Text>
        </View>
    );
};

export default Home;