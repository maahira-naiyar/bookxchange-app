// import React from 'react';
// import { StyleSheet, Text, View,  ScrollView, TouchableOpacity, Linking } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// // import MapView, { Marker } from 'react-native-maps'; // Import MapView and Marker
// import { SafeAreaView } from "react-native-safe-area-context";
// import MapView, { UrlTile, Marker } from 'react-native-maps';
// // --- Mock Data (with real NCR coordinates) ---
// const ngos = [
//   {
//     name: "Books for All Foundation",
//     address: "123 Education Street, Gurugram",
//     distance: "1.5 km",
//     phone: "+919876543210",
//     email: "contact@booksforall.org",
//     verified: true,
//     coordinate: { latitude: 28.4673, longitude: 77.0626 } // Gurugram
//   },
//   {
//     name: "Community Reading Initiative",
//     address: "456 Library Avenue, Noida Sec 62",
//     distance: "2.8 km",
//     phone: "+919876543211",
//     email: "info@communityreading.org",
//     verified: true,
//     coordinate: { latitude: 28.6272, longitude: 77.3731 } // Noida
//   },
//   {
//     name: "Child Education Support",
//     address: "789 Learning Lane, Saket, New Delhi",
//     distance: "4.2 km",
//     phone: "+919876543212",
//     email: "help@childedu.org",
//     verified: true,
//     coordinate: { latitude: 28.5273, longitude: 77.2188 } // Saket, Delhi
//   },
//   {
//     name: "Read & Rise Trust",
//     address: "101 Knowledge Park, Greater Noida",
//     distance: "8.1 km",
//     phone: "+919876543213",
//     email: "support@readandrise.org",
//     verified: false,
//     coordinate: { latitude: 28.4744, longitude: 77.5040 } // Greater Noida
//   },
// ];
// // --- End Mock Data ---

// // This is the starting region the map will focus on (Central Delhi)
// const ncrRegion = {
//   latitude: 28.55, // Central point
//   longitude: 77.25,
//   latitudeDelta: 0.3, // Zoom level
//   longitudeDelta: 0.3,
// };

// export default function NgosScreen({ navigation }) {
  
//   const handleContact = (type, value) => {
//     // ... (your existing contact logic) ...
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* --- Header --- */}
//       <View style={styles.header}>
//         <Ionicons name="map" size={28} color="#fff" />
//         <Text style={styles.headerTitle}>Nearby NGOs</Text>
//       </View>
      
//       <ScrollView>
//         <View style={styles.mainContent}>
          
//           {/* --- NEW INTERACTIVE MAP --- */}
//           <View style={styles.mapContainer}>
//             <MapView
//               style={styles.map}
//               initialRegion={ncrRegion}
//               scrollEnabled={false} // Makes it a "mock" map
//               zoomEnabled={false}
              
//             >

//               <UrlTile
//                   urlTemplate="http://c.tile.openstreetmap.org/{z}/{x}/{y}.png"
//               />
//               {/* Loop through our NGOs and place a Marker for each */}
//               {ngos.map((ngo, index) => (
//                 <Marker
//                   key={index}
//                   coordinate={ngo.coordinate}
//                   title={ngo.name}
//                   description={ngo.address}
//                 >
//                   {/* Custom Pin */}
//                   <View style={styles.pin}>
//                     <Ionicons name="location-sharp" size={30} color="#fff" />
//                   </View>
//                 </Marker>
//               ))}
//             </MapView>
//           </View>
//           {/* --- End Map --- */}


//           {/* --- NGO List --- */}
//           <View style={styles.ngoList}>
//             {ngos.map((ngo) => (
//               <View key={ngo.name} style={styles.card}>
//                 {/* --- NGO Header --- */}
//                 <View style={styles.cardHeader}>
//                   <Text style={styles.ngoName}>{ngo.name}</Text>
//                   {ngo.verified && (
//                     <View style={styles.verifiedTag}>
//                       <Ionicons name="shield-checkmark" size={14} color="#6d28d9" />
//                       <Text style={styles.verifiedText}>Verified</Text>
//                     </View>
//                   )}
//                 </View>
//                 <Text style={styles.ngoDistance}>
//                   <Ionicons name="location-sharp" size={14} color="gray" />
//                   {ngo.distance} away
//                 </Text>
                
//                 {/* ... (rest of your card code is unchanged) ... */}
//                 <View style={styles.contactSection}>
//                   <Text style={styles.ngoAddress}>{ngo.address}</Text>
//                   <TouchableOpacity style={styles.contactRow} onPress={() => handleContact('phone', ngo.phone)}>
//                     <Ionicons name="call-outline" size={16} color="gray" />
//                     <Text style={styles.contactText}>{ngo.phone}</Text>
//                   </TouchableOpacity>
//                   <TouchableOpacity style={styles.contactRow} onPress={() => handleContact('email', ngo.email)}>
//                     <Ionicons name="mail-outline" size={16} color="gray" />
//                     <Text style={styles.contactText}>{ngo.email}</Text>
//                   </TouchableOpacity>
//                 </View>
                
//                 <View style={styles.buttonContainer}>
//                   <TouchableOpacity style={styles.primaryButton}>
//                     <Text style={styles.primaryButtonText}>Request Pickup</Text>
//                   </TouchableOpacity>
//                   <TouchableOpacity style={styles.outlineButton}>
//                     <Text style={styles.outlineButtonText}>Directions</Text>
//                   </TouchableOpacity>
//                 </View>
//               </View>
//             ))}
//           </View>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// // --- Styles (with new styles added) ---
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#bfd6ffff',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 20,
//     backgroundColor: '#6d28d9',
//     borderBottomLeftRadius: 20,
//     borderBottomRightRadius: 20,
//   },
//   headerTitle: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     color: '#fff',
//     marginLeft: 10,
//   },
//   mainContent: {
//     padding: 20,
//   },
  
//   // --- New Map Styles ---
//   mapContainer: {
//     height: 250,
//     borderRadius: 15,
//     overflow: 'hidden', // This is key to make borderRadius work
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: '#e2e8f0',
//   },
//   map: {
//     width: '100%',
//     height: '100%',
//   },
//   pin: {
//     backgroundColor: '#6d28d9',
//     padding: 5,
//     borderRadius: 20,
//     width: 40,
//     height: 40,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 2,
//     borderColor: '#fff',
//   },
//   // --- End New Map Styles ---

//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 15,
//     padding: 20,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   ngoList: {
//     gap: 15,
//   },
//   cardHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 4,
//   },
//   ngoName: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333',
//     flex: 1, 
//   },
//   verifiedTag: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#f5f3ff',
//     paddingVertical: 4,
//     paddingHorizontal: 8,
//     borderRadius: 20,
//     marginLeft: 10,
//   },
//   verifiedText: {
//     fontSize: 12,
//     color: '#6d28d9',
//     fontWeight: 'bold',
//     marginLeft: 4,
//   },
//   ngoDistance: {
//     fontSize: 14,
//     color: 'gray',
//     marginBottom: 15,
//   },
//   contactSection: {
//     borderTopWidth: 1,
//     borderTopColor: '#f5f3ff',
//     paddingTop: 15,
//   },
//   ngoAddress: {
//     fontSize: 14,
//     color: '#333',
//     marginBottom: 10,
//   },
//   contactRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   contactText: {
//     fontSize: 14,
//     color: '#333',
//     marginLeft: 10,
//   },
//   buttonContainer: {
//     flexDirection: 'row',
//     gap: 10,
//     marginTop: 20,
//   },
//   primaryButton: {
//     flex: 1,
//     backgroundColor: '#6d28d9',
//     paddingVertical: 12,
//     borderRadius: 30,
//     alignItems: 'center',
//   },
//   primaryButtonText: {
//     color: '#fff',
//     fontSize: 14,
//     fontWeight: 'bold',
//   },
//   outlineButton: {
//     flex: 1,
//     backgroundColor: 'transparent',
//     borderWidth: 1.5,
//     borderColor: '#6d28d9',
//     paddingVertical: 12,
//     borderRadius: 30,
//     alignItems: 'center',
//   },
//   outlineButtonText: {
//     color: '#6d28d9',
//     fontSize: 14,
//     fontWeight: 'bold',
//   },
// });


// import React from 'react';
// import {
//   StyleSheet, Text, View, ScrollView,
//   TouchableOpacity,  Linking, Alert
// } from 'react-native';
// import { Ionicons } from '@expo/vector-icons'; // <-- MISSING IMPORT
// import MapView, { UrlTile, Marker } from 'react-native-maps'; // <-- MISSING 'Marker'
// import { SafeAreaView } from "react-native-safe-area-context";
// // -----------------------------------------------------------------
// // 1. I'VE ADDED THIS MOCK DATA ARRAY
// // -----------------------------------------------------------------
// const ngos = [
//   {
//     name: 'Goonj - A Voice',
//     address: 'Sarita Vihar, New Delhi',
//     coordinate: { latitude: 28.5246, longitude: 77.2878 },
//     phone: '+91-11-41401216',
//     email: 'mail@goonj.org',
//     verified: true,
//     distance: '3.2km',
//   },
//   {
//     name: 'HelpAge India',
//     address: 'Qutab Institutional Area, New Delhi',
//     coordinate: { latitude: 28.5360, longitude: 77.1868 },
//     phone: '+91-11-41688956',
//     email: 'info@helpageindia.org',
//     verified: true,
//     distance: '5.1km',
//   },
//   {
//     name: 'BookDonors Foundation',
//     address: 'Lajpat Nagar, New Delhi',
//     coordinate: { latitude: 28.5680, longitude: 77.2420 },
//     phone: '+91-98-12345678',
//     email: 'donate@bookdonors.org',
//     verified: false,
//     distance: '1.5km',
//   }
// ];

// // This is the starting region the map will focus on (Central Delhi)
// const ncrRegion = {
//   latitude: 28.55, // Central point
//   longitude: 77.25,
//   latitudeDelta: 0.3, // Zoom level
//   longitudeDelta: 0.3,
// };

// export default function NgosScreen({ navigation }) {

//   // -----------------------------------------------------------------
//   // 2. I'VE ADDED THE LOGIC FOR handleContact
//   // -----------------------------------------------------------------
//   const handleContact = (type, value) => {
//     let url = '';
//     if (type === 'phone') {
//       url = `tel:${value}`;
//     } else if (type === 'email') {
//       url = `mailto:${value}`;
//     }

//     Linking.openURL(url).catch((err) => {
//       Alert.alert('Error', `Could not open ${type} client.`);
//       console.error('Failed to open URL:', err);
//     });
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* --- Header --- */}
//       <View style={styles.header}>
//         <Ionicons name="map" size={28} color="#fff" />
//         <Text style={styles.headerTitle}>Nearby NGOs</Text>
//       </View>

//       <ScrollView>
//         <View style={styles.mainContent}>

//           {/* --- NEW INTERACTIVE MAP --- */}
//           <View style={styles.mapContainer}>
//             <MapView
//               style={styles.map}
//               initialRegion={ncrRegion}
//               scrollEnabled={true} // <-- Set to true
//               zoomEnabled={true}   // <-- Set to true
//             >

//               <UrlTile
//                 urlTemplate="http://c.tile.openstreetmap.org/{z}/{x}/{y}.png"
//               />
//               {/* Loop through our NGOs and place a Marker for each */}
//               {ngos.map((ngo, index) => (
//                 <Marker // <-- This will work now
//                   key={index}
//                   coordinate={ngo.coordinate}
//                   title={ngo.name}
//                   description={ngo.address}
//                 >
//                   {/* Custom Pin */}
//                   <View style={styles.pin}>
//                     <Ionicons name="location-sharp" size={30} color="#6d28d9" />
//                   </View>
//                 </Marker>
//               ))}
//             </MapView>
//           </View>
//           {/* --- End Map --- */}


//           {/* --- NGO List --- */}
//           <View style={styles.ngoList}>
//             {ngos.map((ngo) => (
//               <View key={ngo.name} style={styles.card}>
//                 {/* --- NGO Header --- */}
//                 <View style={styles.cardHeader}>
//                   <Text style={styles.ngoName}>{ngo.name}</Text>
//                   {ngo.verified && (
//                     <View style={styles.verifiedTag}>
//                       <Ionicons name="shield-checkmark" size={14} color="#6d28d9" />
//                       <Text style={styles.verifiedText}>Verified</Text>
//                     </View>
//                   )}
//                 </View>
//                 <Text style={styles.ngoDistance}>
//                   <Ionicons name="location-sharp" size={14} color="gray" />
//                   {' '}{ngo.distance} away
//                 </Text>

//                 {/* ... (rest of your card code is unchanged) ... */}
//                 <View style={styles.contactSection}>
//                   <Text style={styles.ngoAddress}>{ngo.address}</Text>
//                   <TouchableOpacity style={styles.contactRow} onPress={() => handleContact('phone', ngo.phone)}>
//                     <Ionicons name="call-outline" size={16} color="gray" />
//                     <Text style={styles.contactText}>{ngo.phone}</Text>
//                   </TouchableOpacity>
//                   <TouchableOpacity style={styles.contactRow} onPress={() => handleContact('email', ngo.email)}>
//                     <Ionicons name="mail-outline" size={16} color="gray" />
//                     <Text style={styles.contactText}>{ngo.email}</Text>
//                   </TouchableOpacity>
//                 </View>
//               </View>
//             ))}
//           </View>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// // -----------------------------------------------------------------
// // 3. I'VE ADDED A StyleSheet
// // -----------------------------------------------------------------
// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f0f4f8' },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#6d28d9',
//     paddingHorizontal: 15,
//     paddingVertical: 20,
    
//   },
//   headerTitle: {
//     color: '#fff',
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginLeft: 10,
//   },
//   mainContent: { padding: 15 },
//   mapContainer: {
//     height: 250,
//     borderRadius: 12,
//     overflow: 'hidden',
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: '#ddd',
//   },
//   map: { flex: 1 },
//   pin: {
//     backgroundColor: 'white',
//     padding: 3,
//     borderRadius: 20,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//     elevation: 5,
//   },
//   ngoList: {},
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     padding: 15,
//     marginBottom: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   cardHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 5,
//   },
//   ngoName: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   verifiedTag: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#e9d5ff',
//     borderRadius: 12,
//     paddingHorizontal: 8,
//     paddingVertical: 3,
//   },
//   verifiedText: {
//     marginLeft: 4,
//     color: '#6d28d9',
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   ngoDistance: {
//     fontSize: 14,
//     color: 'gray',
//     marginBottom: 15,
//   },
//   contactSection: {
//     borderTopWidth: 1,
//     borderTopColor: '#f0f0f0',
//     paddingTop: 15,
//     marginTop: 10,
//   },
//   ngoAddress: {
//     fontSize: 14,
//     color: '#555',
//     marginBottom: 10,
//   },
//   contactRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   contactText: {
//     marginLeft: 8,
//     fontSize: 14,
//     color: '#007bff',
//   },
// });


import React from 'react';
import {
  StyleSheet, Text, View, ScrollView,
  TouchableOpacity, Linking, Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from "react-native-safe-area-context";

// -----------------------------------------------------------------
// MOCK NGO DATA
// -----------------------------------------------------------------
const ngos = [
  {
    name: 'Goonj - A Voice',
    address: 'Sarita Vihar, New Delhi',
    phone: '+91-11-41401216',
    email: 'mail@goonj.org',
    verified: true,
    distance: '3.2km',
  },
  {
    name: 'HelpAge India',
    address: 'Qutab Institutional Area, New Delhi',
    phone: '+91-11-41688956',
    email: 'info@helpageindia.org',
    verified: true,
    distance: '5.1km',
  },
  {
    name: 'BookDonors Foundation',
    address: 'Lajpat Nagar, New Delhi',
    phone: '+91-98-12345678',
    email: 'donate@bookdonors.org',
    verified: false,
    distance: '1.5km',
  },
  {
    name: 'Astha Foundation',
    address: 'Malviya Nagar, New Delhi',
    phone: '+91-98-12345847',
    email: 'aastha@book.org',
    verified: true,
    distance: '5.5km',
  }
];


export default function NgosScreen({ navigation }) {

  const handleContact = (type, value) => {
    let url = '';
    if (type === 'phone') {
      url = `tel:${value}`;
    } else if (type === 'email') {
      url = `mailto:${value}`;
    }

    Linking.openURL(url).catch((err) => {
      Alert.alert('Error', `Could not open ${type} client.`);
      console.error('Failed to open URL:', err);
    });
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
                  {' '}{ngo.distance} away
                </Text>

                {/* --- Contact Info --- */}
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
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// -----------------------------------------------------------------
// STYLES
// -----------------------------------------------------------------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6d28d9',
    paddingHorizontal: 15,
    paddingVertical: 20,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  mainContent: { padding: 15 },
  ngoList: {},
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  ngoName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  verifiedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e9d5ff',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  verifiedText: {
    marginLeft: 4,
    color: '#6d28d9',
    fontSize: 12,
    fontWeight: '600',
  },
  ngoDistance: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 15,
  },
  contactSection: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 15,
    marginTop: 10,
  },
  ngoAddress: {
    fontSize: 14,
    color: '#555',
    marginBottom: 10,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#007bff',
  },
});