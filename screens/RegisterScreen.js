// import React, { useState } from 'react';
// import { 
//   StyleSheet, Text, View, SafeAreaView, TextInput, 
//   TouchableOpacity, Alert, ActivityIndicator 
// } from 'react-native';

// // -----------------------------------------------------------------
// // 1. IMPORTANT: REPLACE THIS IP WITH YOUR OWN LAPTOP'S IP
// // -----------------------------------------------------------------
// const BACKEND_URL = 'http://192.168.1.5:5000'; // <-- Use your laptop's IP!
// // -----------------------------------------------------------------

// // We get 'navigation' as a prop from the navigator
// export default function RegisterScreen({ navigation }) {
//   // 2. State variables to hold the user's input
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [isLoading, setIsLoading] = useState(false);

//   // 3. This function runs when the "Register" button is pressed
//   const handleSubmit = async () => {
//     // Basic validation
//     if (!username || !email || !password) {
//       Alert.alert('Error', 'Please fill in all fields.');
//       return;
//     }

//     setIsLoading(true);

//     // 4. Send the data to our backend API
//     try {
//       const response = await fetch(`${BACKEND_URL}/api/register`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           username: username,
//           email: email,
//           password: password,
//         }),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         // If response is good (e.g., 201 Created)
//         Alert.alert('Success!', data.message);
//         navigation.goBack(); // Go back to the Welcome screen
//       } else {
//         // If server sends an error (e.g., 409 User exists)
//         Alert.alert('Registration Failed', data.message);
//       }

//     } catch (error) {
//       console.error(error);
//       Alert.alert('Error', 'Could not connect to server.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <Text style={styles.title}>Create Account</Text>
      
//       {/* 5. The Registration Form */}
//       <View style={styles.form}>
//         <TextInput
//           style={styles.input}
//           placeholder="Username"
//           value={username}
//           onChangeText={setUsername} // Updates the 'username' state
//           autoCapitalize="none"
//         />
//         <TextInput
//           style={styles.input}
//           placeholder="Email Address"
//           value={email}
//           onChangeText={setEmail} // Updates the 'email' state
//           keyboardType="email-address"
//           autoCapitalize="none"
//         />
//         <TextInput
//           style={styles.input}
//           placeholder="Password"
//           value={password}
//           onChangeText={setPassword} // Updates the 'password' state
//           secureTextEntry // Hides the password
//           autoCapitalize="none"
//         />
        
//         <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={isLoading}>
//           {isLoading ? (
//             <ActivityIndicator color="white" />
//           ) : (
//             <Text style={styles.buttonText}>Register</Text>
//           )}
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     padding: 20,
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: '#333',
//     marginBottom: 30,
//     marginTop: 20,
//   },
//   form: {
//     width: '100%',
//   },
//   input: {
//     backgroundColor: '#f4f4f5',
//     paddingVertical: 15,
//     paddingHorizontal: 20,
//     borderRadius: 15,
//     fontSize: 16,
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: '#6d28d9',
//     paddingVertical: 18,
//     borderRadius: 30,
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   buttonText: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
// });

import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput,
  TouchableOpacity, Alert, ActivityIndicator,
  KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";

// -----------------------------------------------------------------
// IMPORTANT: REPLACE THIS IP WITH YOUR OWN LAPTOP'S IP
// -----------------------------------------------------------------
const BACKEND_URL = 'http://bookxchange-backend-production.up.railway.app'; // <-- Use your laptop's IP!
// -----------------------------------------------------------------

// We get 'navigation' as a prop from the navigator
export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!username || !email || !password) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    setIsLoading(true);

    try {
      const response = await fetch(`${BACKEND_URL}/api/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username,
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Success!', data.message);
        navigation.goBack(); // Go back to the Welcome screen
      } else {
        Alert.alert('Registration Failed', data.message);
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
      {/* KeyboardAvoidingView handles the keyboard covering input fields */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollView}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join the community and start sharing!</Text>
          
          <View style={styles.form}>
            {/* Username Input */}
            <Text style={styles.label}>Username</Text>
            <TextInput
              style={styles.input}
              placeholder="Pick a unique username"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              placeholderTextColor="#999"
            />
            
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
              placeholder="Create a secure password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry // Hides the password
              autoCapitalize="none"
              placeholderTextColor="#999"
            />
            
            {/* Register Button */}
            <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={isLoading}>
              {isLoading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.buttonText}>Register</Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// --- New Styles ---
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
    fontSize: 36,
    fontWeight: '800', // Bolder
    color: '#272d35ff', // Dark charcoal text
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#5d7089ff', // Muted text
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
    backgroundColor: '#ffffffff', // Clean white background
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
    marginTop:10,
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