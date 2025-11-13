import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput,
  TouchableOpacity, Alert, ActivityIndicator,
  KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
// -----------------------------------------------------------------
// 1. IMPORTANT: REPLACE THIS IP WITH YOUR OWN LAPTOP'S IP
// -----------------------------------------------------------------
const BACKEND_URL = 'http://bookxchange-backend-production.up.railway.app'; // <-- Use your laptop's IP!
// -----------------------------------------------------------------

// We get 'navigation' as a prop
export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in both fields.');
      return;
    }
    setIsLoading(true);

    try {
      const response = await fetch(`${BACKEND_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Login success!
        Alert.alert('Welcome back!', data.message);
        // Navigate to the 'Home' screen and pass the user's data
        // navigation.navigate('Home', { user: data.user });
        navigation.replace('MainTabs', { user: data.user });
      } else {
        // Login failed
        Alert.alert('Login Failed', data.message);
      }

    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Could not connect to server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollView}>
          <Text style={styles.title}>Welcome Back!</Text>
          <Text style={styles.subtitle}>Log in to continue your journey.</Text>
          
          <View style={styles.form}>
            {/* Email Input */}
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="your.email@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#999"
            />
            
            {/* Password Input */}
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Your secure password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              placeholderTextColor="#999"
            />
            
            {/* Login Button */}
            <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={isLoading}>
              {isLoading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.buttonText}>Login</Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// (Styles are the same as RegisterScreen)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#c8eef9ff', // Light pastel purple background
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 34,
    fontWeight: '800', // Bolder
    color: '#495463ff', // Dark charcoal text
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#495463ff', // Muted text
    marginBottom: 32,
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF', // Clean white background
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12, // Softer rounded corners
    fontSize: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0', // Light border
    color: '#333',
  },
  button: {
    backgroundColor: '#ea7197ff', // Your primary purple
    paddingVertical: 18,
    borderRadius: 30, // Pill shape
    alignItems: 'center',
    marginTop: 20,
    shadowColor: "#6d28d9", // Add a subtle shadow
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});