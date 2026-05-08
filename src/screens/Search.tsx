import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  TextInput,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { popularCategory, RecomFoods } from '../data/data';

export default function Search() {
  const navigation = useNavigation<any>();
  const [search, setSearch] = useState('');

  const recentSearches = ['Pizza', 'Sandwich', 'Burger', 'Momos',];

  const filteredFoods = RecomFoods.filter(item =>
    item.foodName.toLowerCase().includes(search.toLowerCase())
  );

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
          <Text style={styles.headerText}>Your Favourite Food</Text>
        </View>

        <TouchableOpacity>
          <View style={styles.cartBox}>
            <Icon name="cart" size={24} color="#254e3a" />
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.searchCont}>
        <TextInput
          placeholder="Search food..."
          cursorColor={'blue'}
          style={styles.searchInput}
          placeholderTextColor="#999"
          value={search}
          onChangeText={text => setSearch(text)}
        />

        <View style={styles.searchIcon}>
          <Icon name="search" size={24} color="#999" />
        </View>

        <TouchableOpacity>
          <View style={styles.filter}>
            <Icon name="funnel-outline" size={24} color="white" />
          </View>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredFoods}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.noResult}>
            No food found
          </Text>
        }
        ListHeaderComponent={
          <>
            <Text style={styles.recentTitle}>Recent Searches</Text>

            <View style={styles.recentSearch}>
              {recentSearches.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSearch(item)}
                >
                  <View style={styles.item}>
                    <Text style={styles.text}>{item}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            {search.trim() === '' && (
              <>
                <View style={styles.popularCont}>
                  <Text style={styles.popularTxt}>
                    Popular Categories
                  </Text>
                </View>

                <View style={styles.cardCont}>
                  {popularCategory.map((item, index) => (
                    <TouchableOpacity key={index}>
                      <View
                        style={[
                          styles.foodStyle,
                          {
                            backgroundColor: item.color,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.textFood,
                            {
                              color: item.textColor,
                            },
                          ]}
                        >
                          {item.name}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            )}

            {search.trim() !== '' && (
              <View style={styles.popularCont}>
                <Text style={styles.popularTxt}>
                  Search Results for "{search}"
                </Text>
              </View>
            )}

            <View style={styles.recCat}>
              <Text style={styles.catTitle}>
                Recommended for You
              </Text>

              <TouchableOpacity>
                <Text style={styles.seeAll}>
                  See all
                </Text>
              </TouchableOpacity>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity>
              <Image
                source={item.image}
                style={styles.cardImage}
              />
            </TouchableOpacity>

            <Text style={styles.ratingCont}>
              {item.rating}
            </Text>

            <View style={styles.foodCont}>
              <Text style={styles.cardCat}>
                {item.foodName}
              </Text>

              <Text style={styles.cardPrice}>
                {item.price}
              </Text>
            </View>

            <Text style={styles.cardIng}>
              {item.foodIngredients}
            </Text>

            <View style={styles.tagCont}>
              <Text style={styles.cardTag}>
                {item.tagTxt}
              </Text>

              <Text style={styles.cardTag}>
                {item.tagtxt2}
              </Text>
            </View>
          </View>
        )}
      />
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

  headerText: {
    color: '#388647',
    fontWeight: '700',
    fontSize: 25,
    paddingLeft: 20,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },

  delCont: {
    flexDirection: 'column',
    width: 250,
    marginRight: 50,
  },

  cartBox: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 20,
    elevation: 10,
  },

  searchCont: {
    marginVertical: 10,
    marginHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },

  searchInput: {
    width: '70%',
    height: 45,
    backgroundColor: '#ffffff',
    borderRadius: 50,
    paddingHorizontal: 35,
  },

  searchIcon: {
    position: 'absolute',
    left: 30,
    top: 10,
  },

  filter: {
    width: 45,
    height: 45,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },

  recentTitle: {
    fontSize: 25,
    paddingLeft: 15,
    marginTop: 30,
    fontWeight: '600',
  },

  recentSearch: {
    flexDirection: 'row',
    gap: 10,
    marginLeft: 15,
    marginTop: 15,
  },

  item: {
    paddingHorizontal: 15,
    height: 40,
    backgroundColor: '#d9d9d9',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
  },

  text: {
    color: 'black',
    fontWeight: '500',
    fontSize: 16,
  },

  popularCont: {
    marginTop: 25,
    marginLeft: 15,
  },

  popularTxt: {
    fontSize: 22,
    fontWeight: '700',
  },

  cardCont: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    marginTop: 15,
  },

  foodStyle: {
    marginTop: 15,
    width: 180,
    height: 180,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },

  textFood: {
    fontSize: 25,
    fontWeight: '700',
  },

  recCat: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 25,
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
    height: 500,
    marginHorizontal: 15,
    marginTop: 25,
    borderRadius: 40,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 5,
  },

  cardImage: {
    width: '100%',
    height: 320,
    resizeMode: 'cover',
  },

  ratingCont: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#ffaa00',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    fontSize: 14,
  },

  foodCont: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 18,
    marginTop: 15,
  },

  cardCat: {
    fontSize: 25,
    fontWeight: '600',
  },

  cardPrice: {
    color: '#254e3a',
    fontSize: 25,
    fontWeight: '700',
  },

  cardIng: {
    marginHorizontal: 18,
    marginTop: 10,
    fontSize: 15,
    fontStyle: 'italic',
  },

  tagCont: {
    flexDirection: 'row',
    gap: 10,
    marginHorizontal: 15,
    marginTop: 25,
  },

  cardTag: {
    backgroundColor: '#ddd',
    borderRadius: 35,
    paddingHorizontal: 15,
    paddingVertical: 6,
  },

  noResult: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
    color: 'gray',
  },
});