import React from 'react';
import { StyleSheet, Text, View,  ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // For icons
import { SafeAreaView } from "react-native-safe-area-context";
// Mock data based on your profile.tsx
const stats = {
  donated: 12,
  sold: 8,
  exchanged: 5,
};

const badges = [
  { name: "First Donation", icon: "🎯", earned: true },
  { name: "Book Lover", icon: "📚", earned: true },
  { name: "Community Hero", icon: "🌟", earned: true },
  { name: "Master Trader", icon: "🤝", earned: false },
  { name: "Eco Warrior", icon: "🌱", earned: false },
];
// End mock data

export default function ProfileScreen({ navigation, user }) {
  // 'user' is passed down from the Tab Navigator

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* --- Header / User Info --- */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={50} color="#6d28d9" />
          </View>
          <Text style={styles.username}>{user ? user.username : 'Book Lover'}</Text>
          <Text style={styles.email}>{user ? user.email : 'user@example.com'}</Text>
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* --- Activity Stats --- */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Your Activity</Text>
          <View style={styles.statItem}>
            {/* THIS IS THE CORRECTED STYLE PROP: */}
            <View style={[styles.statIconContainer, { backgroundColor: '#f5f3ff' }]}>
              <Ionicons name="heart-outline" size={24} color="#6d28d9" />
            </View>
            <Text style={styles.statLabel}>Books Donated</Text>
            <Text style={styles.statValue}>{stats.donated}</Text>
          </View>

          <View style={styles.statItem}>
            {/* THIS IS THE CORRECTED STYLE PROP: */}
            <View style={[styles.statIconContainer, { backgroundColor: '#fffbeb' }]}>
              <Ionicons name="cash-outline" size={24} color="#f59e0b" />
            </View>
            <Text style={styles.statLabel}>Books Sold</Text>
            <Text style={styles.statValue}>{stats.sold}</Text>
          </View>

          <View style={styles.statItem}>
            {/* THIS IS THE CORRECTED STYLE PROP: */}
            <View style={[styles.statIconContainer, { backgroundColor: '#f5f3ff' }]}>
              <Ionicons name="swap-horizontal-outline" size={24} color="#6d28d9" />
            </View>
            <Text style={styles.statLabel}>Books Exchanged</Text>
            <Text style={styles.statValue}>{stats.exchanged}</Text>
          </View>
        </View>
        
        {/* --- Badges --- */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Digital Badges</Text>
          <View style={styles.badgeContainer}>
            {badges.map((badge) => (
              <View 
                key={badge.name} 
                style={[styles.badge, !badge.earned && styles.badgeLocked]}
              >
                <Text style={styles.badgeIcon}>{badge.icon}</Text>
                <Text style={styles.badgeName}>{badge.name}</Text>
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
    backgroundColor: 'rgba(255, 255, 255, 1)',
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    
    backgroundColor: '#f5f3ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  email: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 20,
  },
  editButton: {
    backgroundColor: 'transparent',
    borderColor: '#6d28d9',
    borderWidth: 1.5,
    paddingVertical: 8,
    paddingHorizontal: 25,
    borderRadius: 20,
  },
  editButtonText: {
    color: '#6d28d9',
    fontSize: 14,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: '#fafafa',
    padding: 10,
    borderRadius: 10,
  },
  statIconContainer: {
    width: 45,
    height: 45,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  statLabel: {
    fontSize: 16,
    color: '#333',
    flex: 1, // Takes up remaining space
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  badgeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  badge: {
    alignItems: 'center',
    width: '30%', // 3 per row
    marginBottom: 20,
  },
  badgeLocked: {
    opacity: 0.4,
  },
  badgeIcon: {
    fontSize: 40,
  },
  badgeName: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    marginTop: 5,
  },
});