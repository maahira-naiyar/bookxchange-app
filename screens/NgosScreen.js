import React from 'react';
import { StyleSheet, Text, View,  ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker } from 'react-native-maps'; // Import MapView and Marker
import { SafeAreaView } from "react-native-safe-area-context";
// --- Mock Data (with real NCR coordinates) ---
const ngos = [
  {
    name: "Books for All Foundation",
    address: "123 Education Street, Gurugram",
    distance: "1.5 km",
    phone: "+919876543210",
    email: "contact@booksforall.org",
    verified: true,
    coordinate: { latitude: 28.4673, longitude: 77.0626 } // Gurugram
  },
  {
    name: "Community Reading Initiative",
    address: "456 Library Avenue, Noida Sec 62",
    distance: "2.8 km",
    phone: "+919876543211",
    email: "info@communityreading.org",
    verified: true,
    coordinate: { latitude: 28.6272, longitude: 77.3731 } // Noida
  },
  {
    name: "Child Education Support",
    address: "789 Learning Lane, Saket, New Delhi",
    distance: "4.2 km",
    phone: "+919876543212",
    email: "help@childedu.org",
    verified: true,
    coordinate: { latitude: 28.5273, longitude: 77.2188 } // Saket, Delhi
  },
  {
    name: "Read & Rise Trust",
    address: "101 Knowledge Park, Greater Noida",
    distance: "8.1 km",
    phone: "+919876543213",
    email: "support@readandrise.org",
    verified: false,
    coordinate: { latitude: 28.4744, longitude: 77.5040 } // Greater Noida
  },
];
// --- End Mock Data ---

// This is the starting region the map will focus on (Central Delhi)
const ncrRegion = {
  latitude: 28.55, // Central point
  longitude: 77.25,
  latitudeDelta: 0.3, // Zoom level
  longitudeDelta: 0.3,
};

export default function NgosScreen({ navigation }) {
  
  const handleContact = (type, value) => {
    // ... (your existing contact logic) ...
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* --- Header --- */}
      <View style={styles.header}>
        <Ionicons name="map" size={28} color="#fff" />
        <Text style={styles.headerTitle}>Nearby NGOs</Text>
      </View>
      
      <ScrollView>
        <View style={styles.mainContent}>
          
          {/* --- NEW INTERACTIVE MAP --- */}
          <View style={styles.mapContainer}>
            <MapView
              style={styles.map}
              initialRegion={ncrRegion}
              scrollEnabled={false} // Makes it a "mock" map
              zoomEnabled={false}
            >
              {/* Loop through our NGOs and place a Marker for each */}
              {ngos.map((ngo, index) => (
                <Marker
                  key={index}
                  coordinate={ngo.coordinate}
                  title={ngo.name}
                  description={ngo.address}
                >
                  {/* Custom Pin */}
                  <View style={styles.pin}>
                    <Ionicons name="location-sharp" size={30} color="#fff" />
                  </View>
                </Marker>
              ))}
            </MapView>
          </View>
          {/* --- End Map --- */}


          {/* --- NGO List --- */}
          <View style={styles.ngoList}>
            {ngos.map((ngo) => (
              <View key={ngo.name} style={styles.card}>
                {/* --- NGO Header --- */}
                <View style={styles.cardHeader}>
                  <Text style={styles.ngoName}>{ngo.name}</Text>
                  {ngo.verified && (
                    <View style={styles.verifiedTag}>
                      <Ionicons name="shield-checkmark" size={14} color="#6d28d9" />
                      <Text style={styles.verifiedText}>Verified</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.ngoDistance}>
                  <Ionicons name="location-sharp" size={14} color="gray" />
                  {ngo.distance} away
                </Text>
                
                {/* ... (rest of your card code is unchanged) ... */}
                <View style={styles.contactSection}>
                  <Text style={styles.ngoAddress}>{ngo.address}</Text>
                  <TouchableOpacity style={styles.contactRow} onPress={() => handleContact('phone', ngo.phone)}>
                    <Ionicons name="call-outline" size={16} color="gray" />
                    <Text style={styles.contactText}>{ngo.phone}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.contactRow} onPress={() => handleContact('email', ngo.email)}>
                    <Ionicons name="mail-outline" size={16} color="gray" />
                    <Text style={styles.contactText}>{ngo.email}</Text>
                  </TouchableOpacity>
                </View>
                
                <View style={styles.buttonContainer}>
                  <TouchableOpacity style={styles.primaryButton}>
                    <Text style={styles.primaryButtonText}>Request Pickup</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.outlineButton}>
                    <Text style={styles.outlineButtonText}>Directions</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// --- Styles (with new styles added) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#bfd6ffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#6d28d9',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 10,
  },
  mainContent: {
    padding: 20,
  },
  
  // --- New Map Styles ---
  mapContainer: {
    height: 250,
    borderRadius: 15,
    overflow: 'hidden', // This is key to make borderRadius work
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  pin: {
    backgroundColor: '#6d28d9',
    padding: 5,
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  // --- End New Map Styles ---

  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  ngoList: {
    gap: 15,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  ngoName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1, 
  },
  verifiedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f3ff',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 20,
    marginLeft: 10,
  },
  verifiedText: {
    fontSize: 12,
    color: '#6d28d9',
    fontWeight: 'bold',
    marginLeft: 4,
  },
  ngoDistance: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 15,
  },
  contactSection: {
    borderTopWidth: 1,
    borderTopColor: '#f5f3ff',
    paddingTop: 15,
  },
  ngoAddress: {
    fontSize: 14,
    color: '#333',
    marginBottom: 10,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#6d28d9',
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  outlineButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#6d28d9',
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
  },
  outlineButtonText: {
    color: '#6d28d9',
    fontSize: 14,
    fontWeight: 'bold',
  },
});