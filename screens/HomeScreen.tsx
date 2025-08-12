import { Pressable, ScrollView, StyleSheet, Text, View, Image } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Memory, watchImages } from '../services/BucketService';

const HomeScreen = () => {
  const navigation: any = useNavigation();
  const [items, setItems] = useState<Memory[]>([]);

  useEffect(() => {
    const unsub = watchImages(setItems);
    return unsub;
  }, []);
  
  return (
    <ScrollView style={styles.container}>
        <Pressable onPress={() => navigation.navigate('Add')}>
            <MaterialIcons name="add-photo-alternate" size={24} color="green" />
        </Pressable>

        {items.map(m => (
          <View key={m.id} style={styles.card}>
              <Image style={styles.img} source={{ uri: m.imageUrl }} />
              <Text>{m.title}</Text>
          </View>
        ))}
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: { padding: 20 },
    card: {
        flex: 1,
        backgroundColor: 'white',
        padding: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: 20
    },
    img: { width: '100%', height: 200, objectFit: 'cover' }
});
