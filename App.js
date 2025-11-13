// import React, { useState, useEffect } from 'react';
// import { StyleSheet, Text, View, ActivityIndicator, SafeAreaView } from 'react-native';

// // -----------------------------------------------------------------
// // 1. IMPORTANT: REPLACE THIS IP WITH YOUR OWN
// // -----------------------------------------------------------------
// const BACKEND_URL = 'http://192.168.1.5:5000'; // <-- Use your laptop's IP!
// // -----------------------------------------------------------------


// export default function App() {
//   const [message, setMessage] = useState('Connecting to server...');
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     // This function will run once when the app loads
//     const connectToServer = async () => {
//       try {
//         // 2. Make the app "call" your backend's test route
//         const response = await fetch(BACKEND_URL + '/');
        
//         // 3. Get the text response from the server
//         const text = await response.text();
        
//         // 4. Update the screen with the server's message
//         setMessage(text);
        
//       } catch (error) {
//         // 5. If it fails, show an error
//         console.error("Connection error:", error);
//         setMessage('Failed to connect to server. \n\nIs the server running? \nIs the IP address correct?');
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     connectToServer();
//   }, []);

//   return (
//     <SafeAreaView style={styles.container}>
//       <Text style={styles.title}>BookXChange App</Text>
//       {isLoading ? (
//         <ActivityIndicator size="large" color="#7723ffff" />
//       ) : (
//         <Text style={styles.message}>{message}</Text>
//       )}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 20,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },
//   message: {
//     fontSize: 18,
//     textAlign: 'center',
//     color: '#333',
//   },
// });
//---------------------------------------------------------------------------------
// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';

// // Import our new screens
// import WelcomeScreen from './screens/WelcomeScreen';
// // We'll create this screen in the next step, but let's import it now
// import RegisterScreen from './screens/RegisterScreen'; 
// import LoginScreen from './screens/LoginScreen';     // 1. Import Login
// import HomeScreen from './screens/HomeScreen';
// const Stack = createStackNavigator();

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator>
//         {/* The first screen in the list is the one that loads on startup.
//           We'll hide the default header for this one.
//         */}
//         <Stack.Screen 
//           name="Welcome" 
//           component={WelcomeScreen} 
//           options={{ headerShown: false }} 
//         />
        
//         {/* Our (empty) Register screen. We'll build this next.
//           It will have the default header with a "Back" button.
//         */}
//         <Stack.Screen name="Register" component={RegisterScreen} 
//         options={{ headerShown: false }} />
//         <Stack.Screen 
//           name="Login" 
//           component={LoginScreen} 
//           options={{ headerShown: false }} 
//         />
        
//         {/* 4. Add Home Screen */}
//         <Stack.Screen 
//           name="Home" 
//           component={HomeScreen}
//           options={{ headerShown: false }} // No header for Home
//         />

//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

// // We don't need any styles in this file anymore
//-------------------------------------------------------------------------------
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; // For tab bar icons
import { View } from 'react-native';

// Import all our screens
import WelcomeScreen from './screens/WelcomeScreen';
import RegisterScreen from './screens/RegisterScreen'; 
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';       
import ExchangeScreen from './screens/ExchangeScreen';
import AddBookScreen from './screens/AddBookScreen';
import NgosScreen from './screens/NgosScreen';
import ProfileScreen from './screens/ProfileScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// This is the new Tab Navigator for when you are LOGGED IN
function MainTabNavigator({route}) {
  const { user } = route.params;
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Exchange') {
            iconName = focused ? 'swap-horizontal' : 'swap-horizontal-outline';
          } else if (route.name === 'NGOs') {
            iconName = focused ? 'map' : 'map-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person-circle' : 'person-circle-outline';
          }
          
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6d28d9', // Active icon color
        tabBarInactiveTintColor: 'gray',   // Inactive icon color
      })}
    >
      <Tab.Screen name="Home" options={{ headerShown: false }}>
          {props => <HomeScreen {...props} user={user} />}
      </Tab.Screen>
      <Tab.Screen name="Exchange" component={ExchangeScreen} options={{ headerShown: false }}/>
      
      {/* This is the special '+' button */}
      <Tab.Screen 
        name="AddBook" 
        component={AddBookScreen}
        options={{
          headerShown: false,
          title: 'Add Book',
          tabBarIcon: ({ color }) => (
            <View
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                backgroundColor: '#6d28d9',
                justifyContent: 'center',
                alignItems: 'center',
                bottom: 20, // This makes it "pop up"
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 4,
                elevation: 8,
              }}
            >
              <Ionicons name="add" size={32} color="white" />
            </View>
          ),
          tabBarLabel: () => null, // No text under the '+'
        }}
      />
      
      <Tab.Screen name="NGOs" component={NgosScreen} options={{ headerShown: false }}/>
      <Tab.Screen name="Profile"  options={{ headerShown: false }}>
         {props => <ProfileScreen {...props} user={user} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
// This is your main App navigator
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Screen 1: The Welcome screen */}
        <Stack.Screen 
          name="Welcome" 
          component={WelcomeScreen} 
          options={{ headerShown: false }}
        />
        
        {/* Screen 2: The Register screen */}
        <Stack.Screen 
          name="Register" 
          component={RegisterScreen}
          options={{ headerShown: false }}
        />
        
        {/* Screen 3: The Login screen */}
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }} 
        />
        
        {/* Screen 4: The MAIN APP (with all the tabs) */}
        {/* We navigate to this one screen after login */}
        <Stack.Screen
          name="MainTabs"
          component={MainTabNavigator}
          options={{ headerShown: false }} // Hides the top-level header
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}