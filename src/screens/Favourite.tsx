import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Animated,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { favFood } from '../data/data';

export default function Favourite() {
  const navigation = useNavigation<any>();
  const [selected, setSelected] = useState('dishes');
  const animation = useRef(new Animated.Value(0)).current;
  const TAB_WIDTH = 150;
  const toggleSwitch = (value: 'dishes' | 'Restaurant') => {
    Animated.timing(animation, {
      toValue: value === 'dishes' ? 0 : 1,
      duration: 250,
      useNativeDriver: false,
    }).start();
  };

  const translateX = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, TAB_WIDTH],
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={{ paddingHorizontal: 10 }}>
          <Icon name="menu" size={24} />
        </View>

        <Text style={styles.title}>Your Foods</Text>

        <View style={styles.avatarCont}>
          <TouchableOpacity onPress={() => navigation.navigate('Me')}>
            <Image
              source={require('../assets/profile2.jpg')}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.fvtCont}>
        <View style={styles.textCont}>
          <Text style={styles.collectionCont}>Your Collection</Text>
          <Text style={styles.favCont}>Favorites</Text>
        </View>

        <View style={styles.toggleContainer}>
          <Animated.View
            style={[styles.slider, { transform: [{ translateX }] }]}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={() => toggleSwitch('dishes')}
          >
            <Text style={[styles.text, styles.activeText]}>Dishes</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => toggleSwitch('Restaurant')}
          >
            <Text style={[styles.text, styles.activeText]}>Restaurant</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={favFood}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={{ justifyContent: 'center', alignItems: 'center' }}
            >
              <View
                style={[styles.favoCont, { backgroundColor: item.bgColor }]}
              >
                <Image source={item.faviImage} style={styles.fvImage}></Image>
                <View style={styles.nameCont}>
                  <Text style={styles.fdName}>{item.favFoodName}</Text>
                  <Text style={styles.priceText}>{item.price}</Text>
                </View>
                <Text style={styles.revCont}>{item.reviews}</Text>
                <View style={styles.ovText}>
                  <Text style={styles.ogTxt}>{item.txt1}</Text>
                  <Text style={styles.vegTxt}>{item.txt2}</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        ></FlatList>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e6e3de',
  },

  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#254e3a',
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },

  avatarCont: {
    paddingHorizontal: 10,
  },

  fvtCont: {
    flex: 1,
    backgroundColor: '#FFF',
    marginVertical: 15,
    elevation: 1,
    paddingBottom: 20,
  },

  textCont: {
    marginHorizontal: 10,
    marginVertical: 25,
  },

  collectionCont: {
    color: '#254e3a',
    fontFamily: 'serif',
  },

  favCont: {
    fontSize: 45,
    fontWeight: '900',
  },

  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#b9acac85',
    borderRadius: 25,
    width: 300,
    overflow: 'hidden',
    marginHorizontal: 15,
  },

  button: {
    width: 150,
    paddingVertical: 12,
    alignItems: 'center',
    zIndex: 1,
  },

  text: {
    fontSize: 15,
    fontWeight: '600',
  },

  activeText: {
    color: '#ffffff',
  },

  slider: {
    position: 'absolute',
    width: 150,
    height: '100%',
    backgroundColor: '#000000',
    borderRadius: 25,
  },

  output: {
    marginTop: 20,
    fontSize: 18,
    textAlign: 'center',
  },

  favoCont: {
    width: 380,
    height: 500,
    borderRadius: 55,
    marginVertical: 25,
  },

  fvImage: {
    resizeMode: 'cover',
    width: '100%',
    height: 300,
    borderRadius: 15,
  },

  nameCont: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
  },

  fdName: {
    fontSize: 25,
    fontWeight: '900',
  },

  priceText: {
    fontSize: 25,
    fontWeight: '700',
    color: 'rgb(144, 6, 144)',
  },

  revCont: {
    fontSize: 20,
    paddingHorizontal: 20,
  },

  ovText: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
  },

  ogTxt: {
    height: 30,
    width: 90,
    alignItems: 'center',
    backgroundColor: 'white',
    textAlign: 'center',
    paddingVertical: 5,
    borderRadius: 25,
  },

  vegTxt: {
    height: 30,
    width: 90,
    backgroundColor: 'white',
    textAlign: 'center',
    paddingVertical: 5,
    borderRadius: 25,
  },
});
