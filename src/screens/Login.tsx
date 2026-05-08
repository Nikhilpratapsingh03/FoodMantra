import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ImageBackground,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

type LoginProps = {
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Login({ setIsLoggedIn }: LoginProps) {
  const [isSignup, setIsSignup] = useState(false);

  const flipCard = () => {
    setIsSignup(!isSignup);
  };


  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Please fill all fields');
      return;
    }
    setIsLoggedIn(true);
  };

  const handleSignup = () => {
    if (!signupEmail || !signupPassword || !confirmPassword) {
      Alert.alert('Please fill all fields');
      return;
    }

    if (signupPassword !== confirmPassword) {
      Alert.alert('Passwords do not match');
      return;
    }

    Alert.alert('Signup Successful 🎉');
    flipCard(); 
  };

  return (
    <ImageBackground
      source={require('../assets/download.png')}
      style={styles.container}
    >
      <View style={styles.mainCont}>

        {isSignup ? (
          <>
            <Text style={styles.title}>Create Account ✨</Text>
            <Text style={styles.subtitle}>Sign up to continue</Text>

            <View style={styles.inputBox}>
              <Icon name="mail-outline" size={20} color="#555" />
              <TextInput
                placeholder="Enter Email"
                value={signupEmail}
                onChangeText={setSignupEmail}
                style={styles.input}
              />
            </View>

            <View style={styles.inputBox}>
              <Icon name="lock-closed-outline" size={20} color="#555" />
              <TextInput
                placeholder="Enter Password"
                secureTextEntry={!showPassword}
                value={signupPassword}
                onChangeText={setSignupPassword}
                style={styles.input}
              />
            </View>

            <View style={styles.inputBox}>
              <Icon name="shield-checkmark-outline" size={20} color="#555" />
              <TextInput
                placeholder="Confirm Password"
                secureTextEntry={!showPassword}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                style={styles.input}
              />
            </View>

            <TouchableOpacity style={styles.button} onPress={handleSignup}>
              <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.logsigCont} onPress={flipCard}>
              <Text style={styles.signupCont}>Already have an account?</Text>
              <Text style={styles.loginCont}>Login</Text>
            </TouchableOpacity>
          </>
        ) : (
          
          <>
            <Text style={styles.title}>Welcome Back 👋</Text>
            <Text style={styles.subtitle}>Login to your account</Text>

            <View style={styles.inputBox}>
              <Icon name="mail-outline" size={20} color="#555" />
              <TextInput
                placeholder="Enter Email"
                value={email}
                onChangeText={setEmail}
                style={styles.input}
              />
            </View>

            <View style={styles.inputBox}>
              <Icon name="lock-closed-outline" size={20} color="#555" />
              <TextInput
                placeholder="Enter Password"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                style={styles.input}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
              >
                <Icon
                  name={showPassword ? 'eye' : 'eye-off'}
                  size={20}
                  color="#555"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={{ color: 'white' }}>
                Don't have an account?
              </Text>
              <TouchableOpacity onPress={flipCard}>
                <Text style={styles.signup}> Sign up</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  mainCont: {
    width: '95%',
    height: '50%',
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#ccff00',
  },

  subtitle: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 25,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
    width: '100%',
  },

  input: {
    flex: 1,
    paddingVertical: 12,
    marginLeft: 10,
  },

  button: {
    backgroundColor: '#0d8ac8',
    padding: 15,
    borderRadius: 12,
    width: '100%',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
  },

  footer: {
    flexDirection: 'row',
    marginTop: 20,
  },

  signup: {
    color: '#ccff00',
    fontWeight: '700',
  },
  
  
  logsigCont: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap:10,
  },

  signupCont: {
    marginVertical: 15,
    color: '#ffffff',
  },

  loginCont: {
    color: '#d0ff00',
    fontSize: 15,
    fontWeight: '600'
  },
});
