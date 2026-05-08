import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import  Icon  from 'react-native-vector-icons/Ionicons';

export default function Orders() {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Me')}>
          <Image
            source={require('../assets/profile2.jpg')}
            style={styles.avatar}
          />
        </TouchableOpacity>
        <View style={styles.delCont}>
          <Text style={{ color: '#847c7c' }}>Deliver to</Text>
          <Text style={{ color: '#388647', fontWeight: 700, fontSize: 20 }}>
            Current Location
          </Text>
        </View>
        <View style={styles.cartBox}>
          <Icon name="cart" size={24} color="#254e3a" />
        </View>
      </View>

      <View style={{ marginLeft: 15 }}>
        <Text style={{ fontSize: 35, fontWeight: 700 }}>Orders</Text>
        <Text style={{ color: '#847c7c' }}>
          Ongoing and past culinary Journeys
        </Text>
      </View>
      <View style={styles.orderCont}>
        <View>
          <View>
            <Text style={styles.burgerTxt}> Burger</Text>
            <Text style={styles.orderId}> Order id #8821</Text>
            <View style={styles.offers}>
              <Text style={{ fontWeight: 500 }}>40% OFF</Text>
            </View>
            <View style={styles.priceCont}>
              <Text>$10</Text>
            </View>
          </View>
        </View>
        <View style={styles.orderImage}>
          <Image
            source={require('../assets/burger.jpg')}
            style={{ width: 250, height: 250, borderRadius: 15 }}
          ></Image>
        </View>
        <View style={styles.orderPartner}>
          <View style={styles.partnerCont}>
            <Image
              source={require('../assets/delivery.jpg')}
              style={styles.delivery}
            />
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontWeight: 'bold', fontFamily: 'serif' }}>
                Mohit Rajput
              </Text>
              <Text style={{ fontSize: 10, fontWeight: 300 }}>
                Lead Courier
              </Text>
            </View>
            <View style={styles.calling}>
              <TouchableOpacity>
                <View style={styles.msgCont}>
                  <Icon name="mail-outline" size={24} color="#ffffff" />
                </View>
              </TouchableOpacity>
              <TouchableOpacity>
                <View style={styles.callCont}>
                  <Icon name="call" size={24} color="#ffffff" />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f6f3',
  },

  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },

  delCont: {
    flexDirection: 'column',
    textAlign: 'left',
    marginRight: 100,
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

  orderCont: {
    width: '90%',
    height: 500,
    backgroundColor: 'rgba(180, 108, 200, 0.6)',
    borderRadius: 55,
    marginTop: 30,
    marginLeft: 20,
  },

  orderId: {
    paddingLeft: 28,
    color: '#2d1e38',
  },

  burgerTxt: {
    paddingTop: 25,
    paddingLeft: 25,
    fontSize: 25,
    fontWeight: '600',
    color: 'rgba(52, 6, 65, 0.6)',
  },

  offers: {
    position: 'absolute',
    right: 140,
    top: 45,
    width: 70,
    height: 25,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e4b611',
  },
  priceCont: {
    position: 'absolute',
    right: 20,
    top: 45,
    width: 70,
    height: 25,
    borderRadius: 35,
    elevation: 5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },

  orderImage: {
    alignItems: 'center',
    marginTop: 25,
  },

  orderPartner: {
    width: '90%',
    height: 70,
    borderRadius: 25,
    backgroundColor: '#fff',
    marginLeft: 18,
    marginTop: 25,
    paddingLeft: 15,
    paddingTop: 8,
    elevation: 25
  },

  delivery: {
    width: 50,
    height: 50,
    borderWidth: 1,
    borderColor: '#388647',
    borderRadius: 15,
    elevation: 5
  },

  partnerCont: {
    flexDirection: 'row',
    gap: 10,
  },

  calling: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 150,
    justifyContent: 'space-evenly',
  },
  msgCont: {
    backgroundColor: '#156e01',
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },

  callCont: {
    backgroundColor: '#006dcd',
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
