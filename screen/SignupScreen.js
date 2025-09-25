import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, Animated, KeyboardAvoidingView, Platform } from 'react-native';
import axios from 'axios';
import { LinearGradient } from 'expo-linear-gradient';


const SignupScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const slideAnim = useRef(new Animated.Value(-500)).current;

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Alert.alert("All fields are required");
      return;
    }

    try {
      const response = await axios.post("https://web-production-767c1.up.railway.app/api/signup/", {
        name,
        email,
        password
      });

      console.log("Signup successful:", response.data);
      Alert.alert("Signup Success", "User created!");
      navigation.navigate("Login");
    } catch (error) {
      console.error("Signup Error:", error?.response?.data || error?.message);
      const errorMsg = error?.response?.data?.error || "Something went wrong";
      Alert.alert("Signup Failed", typeof errorMsg === 'string' ? errorMsg : JSON.stringify(errorMsg));
    }
  };

  return (
    <LinearGradient colors={['#a1c4fd', '#c2e9fb']} style={styles.gradient}>
  <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    style={styles.flex}
    contentContainerStyle={styles.centerContent}
  >
    <Animated.View style={[styles.container, { transform: [{ translateY: slideAnim }] }]}>
      <Text style={styles.header}>Signup</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Email Address"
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
      <Text style={styles.loginLink} onPress={() => navigation.navigate('Login')}>
  Already have an account? Login
</Text>
      <Button title="Sign Up" onPress={handleSignup} />
    </Animated.View>
  </KeyboardAvoidingView>
</LinearGradient>

  );
};

const styles = StyleSheet.create({
 flex: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
},
loginLink: {
  marginTop: 8,
  color: 'black',
  textAlign: 'center',
  textDecorationLine: 'underline',
  fontWeight: '600',
},
signupText: {
    marginTop: 20,
    textAlign: 'center',
    color: 'white',
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
  },
  container: {
  width: '90%',
  padding: 24,
  backgroundColor: 'rgba(236, 236, 243, 0.9)',
  borderRadius: 12,
  shadowColor: '#000',
  shadowOffset: { width: 5, height: 5 },
  shadowOpacity: 0.2,
  shadowRadius: 8,
  elevation: 6,
},
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 32,
    textAlign: 'center',
    color: '#333',
  },
  centerContent: {
  flexGrow: 1,
  justifyContent: 'center',
  alignItems: 'center',
},
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    backgroundColor: '#fff',
  },
});

export default SignupScreen;
