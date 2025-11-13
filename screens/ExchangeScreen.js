import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // For icons
import { SafeAreaView } from "react-native-safe-area-context";
// --- Mock Data (Indian Names & NCR Locations) ---
const nearbyUsers = [
  {
    name: "Rohan Gupta",
    distance: "0.5 km",
    location: "Gurugram, Sec 29",
    books: ["The Alchemist", "1984", "Sapiens"],
    interests: ["Fiction", "Philosophy"],
  },
  {
    name: "Priya Sharma",
    distance: "1.2 km",
    location: "Noida, Sec 18",
    books: ["Atomic Habits", "The Lean Startup"],
    interests: ["Non-fiction", "Business"],
  },
  {
    name: "Vikram Singh",
    distance: "2.0 km",
    location: "Hauz Khas, New Delhi",
    books: ["Dune", "Harry Potter", "Percy Jackson"],
    interests: ["Fantasy", "Sci-Fi"],
  },
  {
    name: "Aisha Khan",
    distance: "3.5 km",
    location: "Saket, New Delhi",
    books: ["Ikigai", "Psychology of Money", "Rich Dad Poor Dad"],
    interests: ["Self-Help", "Finance"],
  },
];
// --- End Mock Data ---

export default function ExchangeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      {/* --- Header --- */}
      <View style={styles.header}>
        <Ionicons name="swap-horizontal" size={28} color="#fff" />
        <Text style={styles.headerTitle}>Exchange Books</Text>
      </View>
      
      <ScrollView>
        <View style={styles.mainContent}>
          {/* --- Info Box --- */}
<View style={styles.infoBox}>
            <Ionicons name="map-outline" size={20} color="#6d28d9" />
            <Text style={styles.infoBoxText}>
              Showing book lovers within 
              <Text style={styles.infoBoxBold}> 5 km </Text> 
              of your location
            </Text>
          </View>

          {/* --- User List --- */}
          <View style={styles.userList}>
            {nearbyUsers.map((user) => (
              <View key={user.name} style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.cardHeaderText}>
                    <Text style={styles.userName}>{user.name}</Text>
                    <View style={styles.locationContainer}>
                      <Ionicons name="location-sharp" size={14} color="gray" />
                      <Text style={styles.userLocation}>{user.distance} away ({user.location})</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.chatButton}>
                    <Ionicons name="chatbubble-ellipses-outline" size={16} color="#6d28d9" />
                    <Text style={styles.chatButtonText}>Chat</Text>
                  </TouchableOpacity>
                </View>

                {/* --- Available Books --- */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Available Books:</Text>
                  <View style={styles.tagContainer}>
                    {user.books.map((book) => (
                      <View key={book} style={[styles.tag, styles.bookTag]}>
                        <Text style={styles.bookTagText}>{book}</Text>
                      </View>
                    ))}
                  </View>
                </View>

                {/* --- Interests --- */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Interests:</Text>
                  <View style={styles.tagContainer}>
                    {user.interests.map((interest) => (
                      <View key={interest} style={[styles.tag, styles.interestTag]}>
                        <Text style={styles.interestTagText}>{interest}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#bfd6ffff', // Light pastel background
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#6d28d9', // Primary purple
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
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  infoBoxText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
    flex: 1, // Wraps text
  },
  infoBoxBold: { // <-- ADD THIS STYLE
    fontWeight: 'bold',
  },
  userList: {
    gap: 15,
  },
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: '#f5f3ff',
    paddingBottom: 15,
  },
  cardHeaderText: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  userLocation: {
    fontSize: 13,
    color: 'gray',
    marginLeft: 4,
    flexShrink: 1, // Prevents long text from pushing button
  },
  chatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#6d28d9',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginLeft: 10, // Space from text
  },
  chatButtonText: {
    color: '#6d28d9',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  section: {
    marginTop: 15,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  bookTag: {
    backgroundColor: '#fef3c7', // Pastel yellow
  },
  bookTagText: {
    color: '#b45309', // Dark yellow/brown
    fontSize: 12,
  },
  interestTag: {
    backgroundColor: '#f5f3ff', // Pastel purple
  },
  interestTagText: {
    color: '#6d28d9', // Primary purple
    fontSize: 12,
  },
});