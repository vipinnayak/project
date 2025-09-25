import React, { useState } from 'react';
import { View, TextInput, Button, Text, Alert, StyleSheet } from 'react-native';
import axios from 'axios';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const response = await axios.post("https://web-production-767c1.up.railway.app/api/login/", {
        email,
        password
      });

      Alert.alert('Login Successful', `Welcome ${response.data.user.name}`);
      
     
     navigation.replace("AppDrawer", {
  screen: "Home", 
  params: { user: response.data.user },
});

    } catch (error) {
      console.error("Login Error:", error.response?.data || error.message);
      const errorMsg = error?.response?.data?.error || "Something went wrong";
      Alert.alert("Login Failed", errorMsg);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button title="Login" onPress={handleLogin} />

      <Text style={styles.signupText} onPress={() => navigation.navigate('Signup')}>
        Don't have an account? Signup
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff ',
    justifyContent: 'center',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 32,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  signupText: {
    marginTop: 20,
    textAlign: 'center',
    color: 'blue',
  }
});
