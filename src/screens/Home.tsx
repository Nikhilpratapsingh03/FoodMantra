import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  TouchableOpacity,
  FlatList,
  TextInput,
  Alert
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { cities, foods, popularfood } from '../data/data';

export default function Home() {
  const navigation = useNavigation<any>();

  const [selectedCity, setSelectedCity] = useState('Etawah');
  const [open, setOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);
const [count, setCount] = useState(0);
const toggleCart = (item: any) => {
  const alreadyAdded = cartItems.some(
    cartItem => cartItem.id === item.id
  );

  if (alreadyAdded) {
    // Remove from cart
    setCartItems(prev =>
      prev.filter(cartItem => cartItem.id !== item.id)
    );
    setCount(prev => prev - 1);

    Alert.alert(
      'Removed',
      `${item.foodName} removed from cart`
    );
  } else {
    // Add to cart
    setCartItems(prev => [...prev, item]);
    setCount(prev => prev + 1);

    Alert.alert(
      'Success',
      `${item.foodName} added to cart`
    );
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Me')}>
          <Image
            source={require('../assets/profile2.jpg')}
            style={styles.avatar}
          />
        </TouchableOpacity>

        <View style={styles.textCity}>
          <Text style={{ fontWeight: '300' }}>Choose Your City</Text>

          <TouchableOpacity
            style={styles.selector}
            onPress={() => setOpen(!open)}
          >
            <Text style={styles.text}>{selectedCity} ▼</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity>
          <View style={styles.cartBox}>
  <Icon name="cart" size={24} color="#254e3a" />

  {count > 0 && (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{count}</Text>
    </View>
  )}
</View>
        </TouchableOpacity>
      </View>

      {open && (
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setOpen(false)}
        >
          <View style={styles.dropdown}>
            <FlatList
              data={cities}
              keyExtractor={item => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.item}
                  onPress={() => {
                    setSelectedCity(item);
                    setOpen(false);
                  }}
                >
                  <Text>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      )}

      <FlatList
        ListHeaderComponent={
          <>
            <View style={styles.padding}>
              <Text style={styles.heading}>Get your Favourite Dishes</Text>
              <Text style={styles.heading}>Delivered Fresh</Text>
            </View>

            <View style={styles.searchCont}>
              <TextInput
                placeholder="Search food..."
                cursorColor={'blue'}
                style={styles.searchInput}
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.bannerWrapper}>
              <LinearGradient
                colors={['#00ffee', '#eed70c']}
                style={styles.bannerContainer}
              >
                <Text style={styles.bannerText}>
                  Order a set {'\n'} With 40% {'\n'} Discount
                </Text>

                <TouchableOpacity style={styles.bannerBtn}>
                  <Text style={styles.bannerBtnText}>Order Now</Text>
                </TouchableOpacity>

                <Image
                  source={{
                    uri: 'https://i.pinimg.com/1200x/fc/42/65/fc4265f00d3d967f15e614176cca5413.jpg',
                  }}
                  style={styles.productImage}
                />
              </LinearGradient>
            </View>

            <View style={styles.contCat}>
              <Text style={styles.catTitle}>Categories</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>See all</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              horizontal
              data={foods}
              keyExtractor={item => item.id}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity>
                  <View style={styles.card}>
                    <Text style={styles.cardCat}>{item.name}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />

            <Text style={styles.popularTitle}>Popular Food</Text>
          </>
        }
        data={popularfood}
        numColumns={2}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={[styles.foodCard, { backgroundColor: item.bgColor }]}>
            <TouchableOpacity>
              <Image
                style={styles.foodImage}
                source={{
                  uri: item.foodImage,
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <View style={styles.addCont}>
                <Icon
                  name="add"
                  size={40}
                  color={'white'}
                  
                  onPress={() => toggleCart(item)}
                  />
              </View>
                  </TouchableOpacity>
            <Text style={styles.foodName}>{item.foodName}</Text>
            <Text style={styles.foodVariety}>{item.variety}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },

  textCity: {
    alignItems: 'center',
  },

  selector: {
    padding: 5,
  },

  text: {
    fontWeight: 'bold',
  },

  cartBox: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 20,
    elevation: 3,
  },

  cartText: {
    fontWeight: '700',
  },

  overlay: {
    position: 'absolute',
    width: '100%',
    height: '60%',
    zIndex: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  dropdown: {
    width: 100,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 10,
  },

  item: {
    padding: 12,
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
  },

  padding: {
    paddingHorizontal: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: '900',
  },

  searchCont: {
    alignItems: 'center',
    marginVertical: 10,
  },

  searchInput: {
    width: '90%',
    height: 45,
    backgroundColor: '#ffffff',
    borderRadius: 50,
    paddingHorizontal: 15,
    elevation: 3,
  },

  bannerWrapper: {
    alignItems: 'center',
    marginVertical: 15,
  },

  bannerContainer: {
    width: 350,
    height: 200,
    borderRadius: 20,
    padding: 20,
    overflow: 'hidden',
  },

  bannerText: {
    fontSize: 24,
    fontWeight: '700',
  },

  bannerBtn: {
    backgroundColor: 'black',
    padding: 10,
    borderRadius: 20,
    marginTop: 10,
    width: 120,
    alignItems: 'center',
  },

  bannerBtnText: {
    color: '#fff',
    fontWeight: '600',
  },

  productImage: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 150,
    height: 150,
    transform: [{ rotate: '15deg' }],
  },

  contCat: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 10,
  },

  catTitle: {
    fontSize: 22,
    fontWeight: '700',
  },

  seeAll: {
    color: '#254e3a',
    fontWeight: '700',
  },

  card: {
    marginLeft: 15,
    marginTop: 10,
  },

  cardCat: {
    backgroundColor: 'black',
    color: 'white',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },

  popularTitle: {
    fontSize: 26,
    fontWeight: '900',
    margin: 20,
  },

  foodCard: {
    flex: 1,
    margin: 10,
    backgroundColor: 'item.bgColor',
    borderRadius: 50,
    padding: 10,
    height: 230,
    opacity: 10,
  },

  foodImage: {
    resizeMode: 'cover',
    width: '100%',
    height: 100,
    borderRadius: 20,
    marginTop: 5,
  },

 
  foodName: {
    fontWeight: 'bold',
    fontSize: 20,
    marginTop: 10,
  },

  foodVariety: {
    color: 'blue',
    fontSize: 12,
    marginTop: 10,
  },

  addCont: {
    height: 45,
    width: 45,
    borderRadius: 45,
    backgroundColor: 'black',
    position: 'absolute',
    justifyContent: 'center',
    alignItems:'center', 
    marginHorizontal: 135,
    bottom: 75,
  },

  badge: {
  position: 'absolute',
  top: -5,
  right: -5,
  backgroundColor: 'red',
  width: 20,
  height: 20,
  borderRadius: 10,
  justifyContent: 'center',
  alignItems: 'center',
},

badgeText: {
  color: 'white',
  fontSize: 12,
  fontWeight: 'bold',
},
});
