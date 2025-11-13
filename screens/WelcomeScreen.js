import React from "react";
import {
  StyleSheet,
  Text,
  View,
  
  TouchableOpacity,
  Image,
} from "react-native";
//import { SafeAreaView } from 'react-native/types_generated/index';
// We get 'navigation' as a prop from the navigator
import { SafeAreaView } from "react-native-safe-area-context";
export default function WelcomeScreen({ navigation }) {
  const goToRegister = () => {
    navigation.navigate("Register"); // This tells the navigator to go to the 'Register' screen
  };
  const goToLogin = () => {
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image source={require("../assets/books.png")} style={styles.logo} />
      {/* <Text style={styles.logo}>📚</Text> */}
      <Text style={styles.title}>BookXChange</Text>
      <Text style={styles.subtitle}>Give books a second life.</Text>
      

      <TouchableOpacity style={styles.button} onPress={goToRegister}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.buttonOutline} onPress={goToLogin}>
        <Text style={styles.buttonOutlineText}>I Already Have an Account</Text>
      </TouchableOpacity>
    
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  logo: {
    width: 300,
  height: 300,
  resizeMode: 'contain', // This ensures your logo fits nicely
  marginBottom: 10,
  },
  title: {
    // marginTop:20,
    fontSize: 50,
    fontWeight: "bold",
    color: "#424246ff",
  },
  subtitle: {
    fontSize: 23,
    color: "#37447dff",
    marginTop: 5,
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#ea7197ff", // Our app's primary purple color
    paddingVertical: 15,
    paddingHorizontal: 120,
    borderRadius: 30,
    marginBottom: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  buttonOutline: {
   
    backgroundColor: "#ea7197ff", // Our app's primary purple color
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 30,
    
  },
  buttonOutlineText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

});
