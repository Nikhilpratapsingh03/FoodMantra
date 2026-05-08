import { View, Text, TouchableOpacity, Image, StyleSheet, FlatList, ScrollView, Alert } from 'react-native';
import React, { useState } from 'react';
import { launchImageLibrary } from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { menuSection } from '../data/data';
import { useNavigation } from '@react-navigation/native';


type MeProps = {
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
};


export default function Me({ setIsLoggedIn }: MeProps) {
  const navigation = useNavigation<any>();
  const [imageUri, setImageUri] = useState<string | null>(null);

  const pickImage = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 1,
      },
      response => {
        if (response.didCancel) {
          console.log('User cancelled');
        } else if (response.errorCode) {
          console.log('Error: ', response.errorMessage);
        } else {
          const uri = response.assets?.[0]?.uri;
          if (uri) {
            setImageUri(uri);
          }
        }
      },
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity>
          <Image
            source={require('../assets/profile2.jpg')}
            style={styles.avatar1}
          />
        </TouchableOpacity>
        <View style={styles.delCont}>
          <Text style={{ color: '#388647', fontWeight: 700, fontSize: 20 }}>
            Akhil
          </Text>
        </View>
        <View style={styles.cartBox}>
          <Icon name="cart" size={24} color="#254e3a" />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
      <TouchableOpacity onPress={pickImage} style={styles.avatarCont}>
        <Image
          source={
            imageUri ? { uri: imageUri } : require('../assets/profile2.jpg') 
          }
          style={styles.avatar}
        />
        <Text style={styles.nameCont}>Akhil Shakya</Text>
        <Text style={styles.mailCont}>akhilshakya8445@gmail.com</Text>
      </TouchableOpacity>

      <View style={styles.offersCont}>
        <View style={styles.ordCont}>
          <Text
            style={{
              fontSize: 30,
              fontWeight: '800',
              color: 'rgb(105, 6, 105)',
            }}
          >
            24
          </Text>
          <Text
            style={{
              fontSize: 15,
              textAlign: 'center',
              fontWeight: '500',
              color: 'rgb(105, 6, 105)',
              flexWrap: 'wrap',
            }}
          >
            Total Orders
          </Text>
        </View>

        <View style={styles.pointsCont}>
          <Text
            style={{
              fontSize: 30,
              fontWeight: '800',
              color: 'rgb(9, 114, 111)',
            }}
          >
            1.2k
          </Text>
          <Text
            style={{
              fontSize: 15,
              textAlign: 'center',
              fontWeight: '500',
              color: 'rgb(9, 114, 111)',
            }}
          >
            Loyalty Points
          </Text>
        </View>

        <View style={styles.coupenCont}>
          <Text
            style={{
              fontSize: 30,
              fontWeight: '800',
              color: 'rgb(10, 65, 94)',
            }}
          >
            5
          </Text>
          <Text
            style={{
              fontSize: 15,
              textAlign: 'center',
              fontWeight: '500',
              color: 'rgb(10, 65, 94)',
            }}
          >
            Active Coupens
          </Text>
        </View>
      </View>

   <View style={styles.ordItems}>
   {menuSection.map((item) => (
        <TouchableOpacity key={item.id} style={styles.card}
         onPress={() => {
        if (item.title === 'My Orders') {
          navigation.navigate('Orders'); 
        }
      }}
        >
          
          <View style={styles.left}>
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: item.bgColor },
              ]}
            >
              <Icon name={item.leftIcon} size={30} color={item.iconColor} />
            </View>

            <Text style={styles.title}>{item.title}</Text>
          </View>

          <Icon name="chevron-forward" size={20} color="#999" />

        </TouchableOpacity>
      ))}
    </View>
    
    <TouchableOpacity  onPress={() =>
    Alert.alert(
      'Logout',
      'Do you want to logout?',
      [
        {
          text: 'No',
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: () => setIsLoggedIn(false),
        },
      ],
      { cancelable: true }
    )
  }>
  <View style={styles.logoutCont}>
    <View style={styles.logoutItem}>
      <Icon name='log-out' size={35} color={'red'} />
      <Text style={{ fontSize: 25, fontWeight: '500', color: '#d13e3e' }}>
        Logout
      </Text>
    </View>
  </View>
</TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 150,
    borderWidth: 5,
    borderColor: 'rgba(222, 90, 222, 0.6)',
  },

  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },

  avatar1: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },

  delCont: {
    textAlign: 'left',
    marginRight: 200,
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

  avatarCont: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },

  nameCont: {
    fontSize: 28,
    fontWeight: '500',
  },
  mailCont: {
    fontSize: 18,
    color: '#969090c9',
  },

  offersCont: {
    marginVertical: 35,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },

  ordCont: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 120,
    height: 120,
    backgroundColor: '#rgba(222, 90, 222, 0.6)',
    borderRadius: 45,
  },

  pointsCont: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 120,
    height: 120,
    backgroundColor: 'rgba(150, 228, 225, 0.6)',
    borderRadius: 45,
  },

  coupenCont: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 120,
    height: 120,
    backgroundColor: '#rgba(0, 100, 155, 0.6)',
    borderRadius: 45,
  },

  ordItems: {
  width: '90%',
  alignSelf: 'center',
  backgroundColor: '#fff',
  borderRadius: 12,
  paddingVertical: 10,
  alignItems: 'center'
},

  card: {
    width: '95%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 40,

    marginBottom: 15,
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconCircle: {
    width: 45,
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 15,
    color: '#333',
  },


  logoutCont: {
    width: '95%',
    height: 60,
   alignItems: 'center',
   justifyContent: 'center',
    backgroundColor: '#b29b9b86',
    marginVertical: 80,
    marginHorizontal: 10,
    borderRadius: 40

  },

  logoutItem: {
   flexDirection: 'row',
   gap: 10,
   alignItems:'center'

  }
});
