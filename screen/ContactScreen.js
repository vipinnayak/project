import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ContactScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Contact us at:</Text>
      <Text>Email: support@insuranceapp.com</Text>
      <Text>Phone: +91-1234567890</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  text: { fontSize: 18, marginBottom: 10 }
});

export default ContactScreen;
