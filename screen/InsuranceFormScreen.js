import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, ScrollView } from 'react-native';
import axios from 'axios';

const InsuranceFormScreen = () => {
  const [policyNumber, setPolicyNumber] = useState('');
  const [witnesses, setWitnesses] = useState('');
  const [policeReport, setPoliceReport] = useState('');
  const [lossType, setLossType] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async () => {
    if (!policyNumber || !witnesses || !policeReport || !lossType) {
      Alert.alert("Please fill all fields");
      return;
    }

    if (policyNumber.length !== 6 || isNaN(policyNumber)) {
      Alert.alert("Policy number must be 6 digits");
      return;
    }

    const witnessCount = parseInt(witnesses);
    const report = policeReport.trim().toLowerCase();
    let resolvedStatus = '';

    if (witnessCount > 1 && (report === 'yes' || report === 'no')) {
      resolvedStatus = 'Resolved';
    } else if (witnessCount === 0 && report === 'no') {
      resolvedStatus = 'No Resolve';
    } else if (witnessCount === 0 && report === 'yes') {
      resolvedStatus = 'Pending Enquiry';
    } else {
      resolvedStatus = 'Pending';
    }

    setStatus(resolvedStatus);

    try {
      const response = await axios.post('https://web-production-767c1.up.railway.app/api/insurance/', {
        policy_number: policyNumber,
        witnesses: witnessCount,
        police_report: policeReport,
        loss_type: lossType,
        status: resolvedStatus
      });

      Alert.alert("Success", "Insurance submitted successfully!");
    } catch (error) {
      console.error("Post Error:", error.response?.data || error.message);
      Alert.alert("Error", "Failed to send data to backend");
    }

    // Clear form
    setPolicyNumber('');
    setWitnesses('');
    setPoliceReport('');
    setLossType('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Insurance Details</Text>

      <TextInput
        style={styles.input}
        placeholder="Policy Number (6 digits)"
        value={policyNumber}
        onChangeText={setPolicyNumber}
        keyboardType="numeric"
        maxLength={6}
      />

      <TextInput
        style={styles.input}
        placeholder="Number of Witnesses"
        value={witnesses}
        onChangeText={setWitnesses}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Police Report (Yes / No)"
        value={policeReport}
        onChangeText={setPoliceReport}
      />

      <TextInput
        style={styles.input}
        placeholder="Loss Type (Major / Minor)"
        value={lossType}
        onChangeText={setLossType}
      />

      <Button title="Submit Insurance" onPress={handleSubmit} />

      {status ? (
        <View style={{ marginTop: 20 }}>
          <Text style={styles.statusText}>Status: {status}</Text>
          <Text style={styles.infoText}>Your report has been submitted.</Text>
        </View>
      ) : null}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  statusText: {
    fontSize: 18,
    color: 'blue',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  infoText: {
    marginTop: 10,
    textAlign: 'center',
    color: '#333',
  },
});

export default InsuranceFormScreen;
