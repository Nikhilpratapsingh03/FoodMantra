import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

type SignupProps = {
  flipCard: () => void;
};

export default function SignupUI({ flipCard }: SignupProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert('Please fill all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Passwords do not match ❌');
      return;
    }

    Alert.alert('Account created successfully 🎉');

    flipCard();
  };

  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>Create Account ✨</Text>
      <Text style={styles.subtitle}>Sign up to get started</Text>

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
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Icon
            name={showPassword ? 'eye' : 'eye-off'}
            size={20}
            color="#555"
          />
        </TouchableOpacity>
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
      <View style={styles.footer}>
        <Text style={{ color: '#ddd' }}>Already have an account?</Text>
        <TouchableOpacity onPress={flipCard}>
          <Text style={styles.signup}> Login</Text>
        </TouchableOpacity>
      </View>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#c6ff00', 
  },

  subtitle: {
    fontSize: 14,
    color: '#ddd',
    marginBottom: 25,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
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
    backgroundColor: '#1da1f2',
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
    color: '#c6ff00',
    fontWeight: '700',
  },
});