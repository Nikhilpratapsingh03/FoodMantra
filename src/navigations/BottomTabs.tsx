import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import Home from '../screens/Home';
import Orders from '../screens/Orders';
import Search from '../screens/Search';
import Favourite from '../screens/Favourite';
import Me from '../screens/Me';

const Tab = createBottomTabNavigator();

export default function BottomTabs({ setIsLoggedIn }: any) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        animation: 'shift',

        tabBarStyle: styles.tabBar,

        tabBarIcon: ({ focused }) => {
          let iconName: string = '';

          if (route.name === 'Home') iconName = 'home-outline';
          else if (route.name === 'Orders') iconName = 'cart-outline';
          else if (route.name === 'Search') iconName = 'search-outline';
          else if (route.name === 'Favourite') iconName = 'heart-outline';
          else if (route.name === 'Me') iconName = 'person-outline';

          return (
            <View style={[styles.iconContainer, focused && styles.activeIcon]}>
              <Icon name={iconName} size={ 24} color={focused ? 'black' : 'gray'} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Orders" component={Orders} />
      <Tab.Screen name="Search" component={Search} />
      <Tab.Screen name="Favourite" component={Favourite} />
      <Tab.Screen name="Me">
  {(props) => <Me {...props} setIsLoggedIn={setIsLoggedIn} />}
</Tab.Screen>
    </Tab.Navigator>
  );
}
const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    height: 70,
    backgroundColor: 'rgba(0,0,0,0.8)',
    borderRadius: 40,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    elevation: 10,
  },

  iconContainer: {
    borderRadius: 10,
  },

  activeIcon: {
    height: 50,
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
    backgroundColor: 'rgb(11, 255, 92)',
  },
});
