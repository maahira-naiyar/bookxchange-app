// import React, { useState, useEffect } from 'react';
// import {
//   StyleSheet, Text, View,  TextInput,
//   ScrollView, FlatList, Image, TouchableOpacity
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Ionicons } from '@expo/vector-icons';

// // --- Mock Data ---
// const CATEGORIES = [
//   { id: '1', name: 'Fiction', icon: 'book' },
//   { id: '2', name: 'Academic', icon: 'school' },
//   { id: '3', name: 'Non-Fiction', icon: 'earth' },
//   { id: '4', name: 'Kids', icon: 'happy' },
//   { id: '5', name: 'Sci-Fi', icon: 'planet' },
// ];

// const ALL_BOOKS = [
//   { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: '₹299', image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop' },
//   { id: '2', title: '1984', author: 'George Orwell', price: '₹249', image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop' },
//   { id: '3', title: 'To Kill a Mockingbird', author: 'Harper Lee', price: '₹349', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop' },
//   { id: '4', title: 'Pride and Prejudice', author: 'Jane Austen', price: '₹199', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop' },
//   { id: '5', title: 'The Catcher in the Rye', author: 'J.D. Salinger', price: '₹279', image: 'https://images.unsplash.com/photo-1579893988450-43b91316b245?w=400&h=600&fit=crop' },
//   { id: '6', title: 'Moby Dick', author: 'Herman Melville', price: '₹399', image: 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=400&h=600&fit=crop' },
//   { id: '7', title: 'War and Peace', author: 'Leo Tolstoy', price: '₹499', image: 'https://images.unsplash.com/photo-1588666309207-18f0a0655d83?w=400&h=600&fit=crop' },
//   { id: '8', title: 'The Hobbit', author: 'J.R.R. Tolkien', price: '₹329', image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop' },
//   { id: '9', title: 'Sapiens', author: 'Yuval Noah Harari', price: '₹449', image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=400&h=600&fit=crop' },
//   {id: '10', title: 'Sapiens', author: 'Yuval Noah Harari', price: '₹449', image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=400&h=600&fit=crop' },
//   { id: '11', title: 'The Alchemist', author: 'Paulo Coelho', price: '₹289', image: 'https://images.unsplash.com/photo-1583763717140-62a01f893e68?w=400&h=600&fit=crop' },
//   { id: '12', title: 'Atomic Habits', author: 'James Clear', price: '₹479', image: 'https://images.unsplash.com/photo-1544716278-ca5131f20106?w=400&h=600&fit=crop' },
//   { id: '13', title: 'Ikigai', author: 'Héctor García', price: '₹359', image: 'https://images.unsplash.com/photo-1561086036-3380090de093?w=400&h=600&fit=crop' },
//   { id: '14', title: 'Norwegian Wood', author: 'Haruki Murakami', price: '₹399', image: 'https://images.unsplash.com/photo-1550950675-7f61c00d4187?w=400&h=600&fit=crop' },
//   { id: '15', title: 'The Psychology of Money', author: 'Morgan Housel', price: '₹429', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop' },
//   { id: '16', title: 'Animal Farm', author: 'George Orwell', price: '₹149', image: 'https://images.unsplash.com/photo-1520322082798-5e394c14b1e6?w=400&h=600&fit=crop' },
// ];
// // --- End Mock Data ---


// // export default function HomeScreen({ navigation, route }) {
//   // Get the user data passed from the Login screen
// export default function HomeScreen({ navigation, route, user }) {
//   //const { user } = route.params;

// //   const [searchQuery, setSearchQuery] = useState('');
// //   const [filteredBooks, setFilteredBooks] = useState(ALL_BOOKS);
// // --- New State Logic ---
// const [searchQuery, setSearchQuery] = useState('');

// // This holds the FULL list of books (either all of them, or all search results)
// const [fullBookList, setFullBookList] = useState(ALL_BOOKS);

// // This holds only the books WE ARE SHOWING (the paginated list)
// const [displayedBooks, setDisplayedBooks] = useState([]);

// // This tracks which "page" of results we are on.
// const [currentPage, setCurrentPage] = useState(1);

// // --- Constants for Pagination ---
// const INITIAL_LOAD_SIZE = 10; // Your 9 books
// const LOAD_MORE_SIZE = 6;    // Your 6 more books

//   // This function runs every time the searchQuery changes
//   // --- New useEffect Logic ---

// // 1. This hook runs when the search text changes
// useEffect(() => {
//   let filtered;
//   if (searchQuery === '') {
//     // If search is empty, the full list is ALL books
//     filtered = ALL_BOOKS;
//   } else {
//     // If search has text, filter ALL books
//     filtered = ALL_BOOKS.filter(book => 
//       book.title.toLowerCase().includes(searchQuery.toLowerCase())
//     );
//   }
//   // Set the full list and reset the page to 1
//   setFullBookList(filtered);
//   setCurrentPage(1);
// }, [searchQuery]); // Re-runs only when searchQuery changes


// // 2. This hook runs when the list or page changes
// useEffect(() => {
//   // If searching, show all results at once (no pagination)
//   if (searchQuery !== '') {
//     setDisplayedBooks(fullBookList);
//   } else {
//     // If not searching, calculate the paginated slice
//     const sliceEnd = INITIAL_LOAD_SIZE + (currentPage - 1) * LOAD_MORE_SIZE;
//     setDisplayedBooks(fullBookList.slice(0, sliceEnd));
//   }
// }, [fullBookList, currentPage]); // Re-runs when the full list or page number changes

// // --- New "Load More" Function ---
// const handleLoadMore = () => {
//   // Simply increase the current page number
//   setCurrentPage(prevPage => prevPage + 1);
// };

// // --- New "Load More" Button Component ---
// const renderFooter = () => {
//   // Only show the button if:
//   // 1. We are NOT searching
//   // 2. We haven't already displayed all the books
//   if (searchQuery === '' && displayedBooks.length < fullBookList.length) {
//     return (
//       <TouchableOpacity style={styles.loadMoreButton} onPress={handleLoadMore}>
//         <Text style={styles.loadMoreButtonText}>Load More</Text>
//       </TouchableOpacity>
//     );
//   }
//   return null; // Return nothing if conditions aren't met
// };


//   // This renders one category "chip"
//   const renderCategory = ({ item }) => (
//     <TouchableOpacity style={styles.categoryChip}>
//       <Ionicons name={item.icon} size={20} color="#6d28d9" />
//       <Text style={styles.categoryText}>{item.name}</Text>
//     </TouchableOpacity>
//   );

//   // This renders one book "card" in the grid
//   const renderBook = ({ item }) => (
//     <TouchableOpacity style={styles.bookCard}>
//       <Image source={{ uri: item.image }} style={styles.bookImage} />
//       <Text style={styles.bookTitle} numberOfLines={1}>{item.title}</Text>
//       <Text style={styles.bookAuthor} numberOfLines={1}>{item.author}</Text>
//       <Text style={styles.bookPrice}>{item.price}</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* --- Header --- */}
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.headerWelcome}>Welcome back,</Text>
//           <Text style={styles.headerUser}>{user.username}</Text>
//         </View>
//         <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
//           <Image 
//             source={{ uri: `https://avatar.iran.liara.run/username?username=${user.username}` }} 
//             style={styles.profilePic} 
//           />
//         </TouchableOpacity>
//       </View>

//       {/* --- Search Bar --- */}
//       <View style={styles.searchBarContainer}>
//         <Ionicons name="search" size={20} color="gray" style={styles.searchIcon} />
//         <TextInput
//           style={styles.searchInput}
//           placeholder="Search books, authors..."
//           value={searchQuery}
//           onChangeText={setSearchQuery}
//         />
//       </View>

//       {/* This FlatList contains all the content (categories + books)
//           This makes the *entire page* scrollable, not just the lists
//       */}
//       <FlatList
//         ListHeaderComponent={
//           <>
//             {/* --- Categories Row --- */}
//             <Text style={styles.sectionTitle}>Categories</Text>
//             <FlatList
//               data={CATEGORIES}
//               renderItem={renderCategory}
//               keyExtractor={item => item.id}
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               style={styles.categoryList}
//             />
//             {/* --- Books Grid Title --- */}
//             <Text style={styles.sectionTitle}>Available Books</Text>
//           </>
//         }
//         data={displayedBooks} // <-- CHANGE THIS
//         renderItem={renderBook}
//         keyExtractor={item => item.id}
//         numColumns={2}
//         contentContainerStyle={styles.bookList}
//         ListFooterComponent={renderFooter}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   header: {
//     paddingHorizontal: 20,
//     paddingTop: 20,
//     paddingBottom: 10,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   headerWelcome: {
//     fontSize: 16,
//     color: 'gray',
//   },
//   headerUser: {
//     fontSize: 24,
//     fontWeight: 'bold',
//   },
//   profilePic: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//   },
//   searchBarContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#f5f3ff',
//     borderRadius: 15,
//     marginHorizontal: 20,
//     paddingHorizontal: 15,
//     marginBottom: 20,
//   },
//   searchIcon: {
//     marginRight: 10,
//   },
//   searchInput: {
//     flex: 1,
//     height: 50,
//     fontSize: 16,
//   },
//   sectionTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginHorizontal: 20,
//     marginBottom: 15,
//   },
//   categoryList: {
//     paddingLeft: 20,
//     marginBottom: 20,
//   },
//   categoryChip: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#f5f3ff',
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//     borderRadius: 20,
//     marginRight: 10,
//   },
//   categoryText: {
//     marginLeft: 5,
//     fontWeight: '600',
//     color: '#6d28d9',
//   },
//   bookList: {
//     paddingHorizontal: 20,
//     paddingBottom: 20,
//   },
//   loadMoreButton: { // <-- ADD THIS STYLE
//     backgroundColor: '#f5f3ff',
//     borderRadius: 20,
//     paddingVertical: 12,
//     paddingHorizontal: 30,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginVertical: 20,
//     marginHorizontal: 40,
//     borderWidth: 1,
//     borderColor: '#6d28d9',
//   },
//   loadMoreButtonText: { // <-- ADD THIS STYLE
//     color: '#6d28d9',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   bookCard: {
//     flex: 1,
//     backgroundColor: 'white',
//     borderRadius: 10,
//     marginBottom: 20,
//     marginHorizontal: 5,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 3.84,
//     elevation: 5,
//   },
//   bookImage: {
//     width: '100%',
//     height: 200,
//     borderTopLeftRadius: 10,
//     borderTopRightRadius: 10,
//     resizeMode: 'cover',
//   },
//   bookTitle: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginTop: 10,
//     marginHorizontal: 10,
//   },
//   bookAuthor: {
//     fontSize: 14,
//     color: 'gray',
//     marginHorizontal: 10,
//     marginBottom: 5,
//   },
//   bookPrice: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#6d28d9',
//     marginHorizontal: 10,
//     marginBottom: 10,
//   },
//   // ... (inside your StyleSheet.create)

// });
//------------------------------------------------------------------------------------------

import React, { useState, useEffect } from 'react';
import {
  StyleSheet, Text, View,  TextInput,
  ScrollView, FlatList, Image, TouchableOpacity, ActivityIndicator, Pressable, Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native'; // Import this

// -----------------------------------------------------------------
// 1. IMPORTANT: REPLACE THIS IP WITH YOUR OWN LAPTOP'S IP
// -----------------------------------------------------------------
const BACKEND_URL = 'http://bookxchange-backend-production.up.railway.app'; // <-- Use your laptop's IP!
// -----------------------------------------------------------------

// --- Mock Categories ---
const ALL_BOOKS = [
 
  { id: '2', title: '1984', author: 'George Orwell', price: '₹249', image: require('../assets/books/1984.jpg')  },
  
  { id: '15', title: 'Iliad', author: 'Homer', price: '₹129', image: require('../assets/books/iliad.jpg')  },
  { id: '4', title: 'Pride and Prejudice', author: 'Jane Austen', price: '₹199', image: require('../assets/books/Pride.jpg')  },
  { id: '5', title: 'The Catcher in the Rye', author: 'J.D. Salinger', price: '₹279', image: require('../assets/books/catch.png')  },
  { id: '6', title: 'Samsara', author: 'Saksham Garg', price: '₹399', image: require('../assets/books/Samsara.jpg') },
   { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: '₹299', image: require('../assets/books/gatsby.jpg') },
   { id: '7', title: 'War and Peace', author: 'Leo Tolstoy', price: '₹499', image: require('../assets/books/Warpeace.jpg')  },
  { id: '3', title: 'To Kill a Mockingbird', author: 'Harper Lee', price: '₹349', image: require('../assets/books/Mockingbird.webp')  },
   { id: '8', title: 'The Hobbit', author: 'J.R.R. Tolkien', price: '₹329', image: require('../assets/books/hobbit.jpg')  },
  { id: '9', title: 'Crime and Punishment', author: 'Fyodor Dostoevsky', price: '₹449', image: require('../assets/books/crime.jpg') },
  {id: '10', title: 'The Hunger Games', author: 'Suzanne Collins', price: '₹449', image: require('../assets/books/hungergames.jpg') },
  { id: '11', title: 'The Alchemist', author: 'Paulo Coelho', price: '₹289', image: require('../assets/books/The-Alchemist.png')  },
  { id: '12', title: 'Atomic Habits', author: 'James Clear', price: '₹479', image: require('../assets/books/atomic.jpg')  },
  { id: '13', title: 'Ikigai', author: 'Héctor García', price: '₹359', image: require('../assets/books/Ikigai.png')  },
  { id: '14', title: 'Norwegian Wood', author: 'Haruki Murakami', price: '₹399', image: require('../assets/books/norway.jpg')  },
  
  { id: '16', title: 'Animal Farm', author: 'George Orwell', price: '₹149', image: require('../assets/books/animal.jpg')  },
];
// --- End Mock Data ---
const CATEGORIES = [
  { id: '1', name: 'Fiction', icon: 'book' },
  { id: '2', name: 'Academic', icon: 'school' },
  { id: '3', name: 'Non-Fiction', icon: 'earth' },
  { id: '4', name: 'Kids', icon: 'happy' },
  { id: '5', name: 'Sci-Fi', icon: 'planet' },
];



// We no longer need the ALL_BOOKS mock data!

export default function HomeScreen({ navigation, user }) { // 'user' is now a direct prop
  
  // --- State for real data ---
  const [isLoading, setIsLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState(null); // <-- ADD THIS
  const [allBooks, setAllBooks] = useState([]); // This will hold our DB books
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredBooks, setFilteredBooks] = useState([]);

  // --- Fetch Books from DB ---
  const fetchBooks = async () => {
try {
      setIsLoading(true);
      const response = await fetch(`${BACKEND_URL}/api/books/all`);
      const dbBooks = await response.json();
      
      if (response.ok) {
        // --- This is the new logic ---
        // 1. Get titles from real books to prevent duplicates
        const dbBookTitles = new Set(dbBooks.map(b => b.title));
        
        // 2. Filter mock data to remove any duplicates
        const filteredMockBooks = ALL_BOOKS.filter(b => !dbBookTitles.has(b.title));
        
        // 3. Combine them, putting your new (real) books first
        const combinedBooks = [...dbBooks, ...filteredMockBooks];

        setAllBooks(combinedBooks); // Store all books
        setFilteredBooks(combinedBooks); // Set filtered list initially
        // --- End of new logic ---

      } else {
        // If server fails, just load the mock data
        console.warn('Failed to fetch new books. Showing mock data.');
        setAllBooks(ALL_BOOKS);
        setFilteredBooks(ALL_BOOKS);
      }
    } catch (error) {
      console.error('Fetch books error:', error);
      // If server is off, just load the mock data
      console.warn('Server offline. Showing mock data.');
      setAllBooks(ALL_BOOKS);
      setFilteredBooks(ALL_BOOKS);
    } finally {
      setIsLoading(false);
    }
  };

  // useFocusEffect runs every time you "focus" or land on this screen.
  // This is better than useEffect because it will refresh the list
  // after you add a new book and navigate back.
  useFocusEffect(
    React.useCallback(() => {
      fetchBooks();
    }, [])
  );

  // --- Search Logic ---
  useEffect(() => {
    if (searchQuery === '') {
      setFilteredBooks(allBooks);
    } else {
      const newFilteredBooks = allBooks.filter(book =>
        book.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredBooks(newFilteredBooks);
    }
  }, [searchQuery, allBooks]); // Re-run when search or the main book list changes


  // --- Render Functions (no changes here) ---
  const renderCategory = ({ item }) => (
    <TouchableOpacity style={styles.categoryChip}>
      <Ionicons name={item.icon} size={20} color="#6d28d9" />
      <Text style={styles.categoryText}>{item.name}</Text>
    </TouchableOpacity>
  );
  // This renders one book "card" in the grid
  const renderBook = ({ item }) => {
    
    // 1. Determine the correct image source
    let imageSource;
    if (item.imageUrl) {
      // Case 1: Real DB image (it's a URL string)
      imageSource = { uri: item.imageUrl };
    } else if (item.image && typeof item.image === 'number') {
      // Case 2: Local mock data (it's a require() number)
      imageSource = item.image;
    } else if (item.image && typeof item.image === 'string') {
      // Case 3: Old mock data (it's a URL string, just in case)
      imageSource = { uri: item.image };
    } else {
      // Case 4: Fallback placeholder
      imageSource = { uri: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit.crop' };
    }

    return (
      <TouchableOpacity style={styles.bookCard} onPress={() => setSelectedBook(item)}>
        <Image 
          source={imageSource} // <-- Use the new dynamic source
          style={styles.bookImage} 
        />
        <Text style={styles.bookTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.bookAuthor} numberOfLines={1}>{item.author}</Text>
        <Text style={styles.bookPrice}>
          {item.type === 'donate' ? 'Donation' :
           (item.type === 'sell' ? `₹${item.price}` : item.price)
          }
        </Text>
      </TouchableOpacity>
    );
  };

  // --- Main Return ---
  return (
    <SafeAreaView style={styles.container}>
      {/* --- Header --- */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerWelcome}>Welcome back</Text>
          {/* We get 'user' as a direct prop now */}
          <Text style={styles.headerUser}>{user ? user.username : 'Guest'}</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Image 
            source={{ uri: `https://avatar.iran.liara.run/username?username=${user ? user.username : 'guest'}` }} 
            style={styles.profilePic} 
          />
        </TouchableOpacity>
      </View>

      {/* --- Search Bar --- */}
      <View style={styles.searchBarContainer}>
        <Ionicons name="search" size={20} color="gray" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search books, authors..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* --- Main Content --- */}
      {isLoading ? (
        // Show a loading spinner while fetching
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#6d28d9" />
        </View>
      ) : (
        // Show the list once loaded
        <FlatList
          ListHeaderComponent={
            <>
              {/* Categories Row */}
              <Text style={styles.sectionTitle}>Categories</Text>
              <FlatList
                data={CATEGORIES}
                renderItem={renderCategory}
                keyExtractor={item => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.categoryList}
              />
              {/* Books Grid Title */}
              <Text style={styles.sectionTitle}>Available Books</Text>
            </>
          }
          data={filteredBooks} // Use the dynamic, filtered list
          renderItem={renderBook}
          keyExtractor={item => (item._id ? item._id.toString() : item.id.toString())} // The robust key extractor
          numColumns={2}
          contentContainerStyle={styles.bookList}
          ListEmptyComponent={ // Show this if no books are found
            <Text style={styles.emptyText}>No books found matching your search.</Text>
          }
          // Note: The "Load More" logic and button have been removed for now
          // to simplify the code, as requested earlier.
        />
      )}

      {/* --- THIS IS THE BOOK DETAIL MODAL --- */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={selectedBook !== null} // The modal is visible if a book is selected
        onRequestClose={() => setSelectedBook(null)} // For Android back button
      >
        {/* Pressable backdrop to close the modal */}
        <Pressable 
          style={styles.modalBackdrop} 
          onPress={() => setSelectedBook(null)} 
        />
        
        <View style={styles.modalContent}>
          {/* We check if selectedBook exists before trying to read its data */}
          {selectedBook && (
            <>
              <Image 
                source={
                  selectedBook.imageUrl ? { uri: selectedBook.imageUrl } :
                  (selectedBook.image && typeof selectedBook.image === 'number') ? selectedBook.image :
                  (selectedBook.image && typeof selectedBook.image === 'string') ? { uri: selectedBook.image } :
                  { uri: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit.crop' }
                } 
                style={styles.modalImage} 
              />
              <Text style={styles.modalTitle}>{selectedBook.title}</Text>
              <Text style={styles.modalAuthor}>by {selectedBook.author}</Text>
              
              <Text style={styles.modalDescription}>
                {selectedBook.description ? selectedBook.description : "A great book to read. This book is listed for sale or donation."}
              </Text>

              <View style={styles.modalPriceContainer}>
                <Text style={styles.modalPriceLabel}>Price</Text>
                <Text style={styles.modalPrice}>
                  {selectedBook.type === 'donate' ? 'Donation' :
                   (selectedBook.type === 'sell' ? `₹${selectedBook.price}` : selectedBook.price)
                  }
                </Text>
              </View>

              <View style={styles.modalButtonContainer}>
                <TouchableOpacity style={styles.modalButtonPrimary}>
                  <Text style={styles.modalButtonPrimaryText}>Buy Now</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalButtonOutline}>
                  <Text style={styles.modalButtonOutlineText}>Exchange</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </Modal>
      {/* --- END OF MODAL --- */}

    </SafeAreaView>
  );
}

// const renderBook = ({ item }) => {
    
//     // 1. Determine the correct image source
//     let imageSource;
//     if (item.imageUrl) {
//       // Case 1: Real DB image (it's a URL string)
//       imageSource = { uri: item.imageUrl };
//     } else if (item.image && typeof item.image === 'number') {
//       // Case 2: Local mock data (it's a require() number)
//       imageSource = item.image;
//     } else if (item.image && typeof item.image === 'string') {
//       // Case 3: Old mock data (it's a URL string, just in case)
//       imageSource = { uri: item.image };
//     } else {
//       // Case 4: Fallback placeholder
//       imageSource = { uri: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit.crop' };
//     }

//     return (
//       <TouchableOpacity style={styles.bookCard} onPress={() => setSelectedBook(item)}>
//         <Image 
//           source={imageSource} // <-- Use the new dynamic source
//           style={styles.bookImage} 
//         />
//         <Text style={styles.bookTitle} numberOfLines={1}>{item.title}</Text>
//         <Text style={styles.bookAuthor} numberOfLines={1}>{item.author}</Text>
//         <Text style={styles.bookPrice}>
//           {item.type === 'donate' ? 'Donation' :
//            (item.type === 'sell' ? `₹${item.price}` : item.price)
//           }
//         </Text>
//       </TouchableOpacity>
//     );
//   };

//       {/* --- Search Bar --- */}
//       <View style={styles.searchBarContainer}>
//         <Ionicons name="search" size={20} color="gray" style={styles.searchIcon} />
//         <TextInput
//           style={styles.searchInput}
//           placeholder="Search books, authors..."
//           value={searchQuery}
//           onChangeText={setSearchQuery}
//         />
//       </View>

//       {/* --- Main Content --- */}
//       {isLoading ? (
//         // Show a loading spinner while fetching
//         <View style={styles.loaderContainer}>
//           <ActivityIndicator size="large" color="#6d28d9" />
//         </View>
//       ) : (
//         // Show the list once loaded
//         <FlatList
//           ListHeaderComponent={
//             <>
//               {/* Categories Row */}
//               <Text style={styles.sectionTitle}>Categories</Text>
//               <FlatList
//                 data={CATEGORIES}
//                 renderItem={renderCategory}
//                 keyExtractor={item => item.id}
//                 horizontal
//                 showsHorizontalScrollIndicator={false}
//                 style={styles.categoryList}
//               />
//               {/* Books Grid Title */}
//               <Text style={styles.sectionTitle}>Available Books</Text>
//             </>
//           }
//           data={filteredBooks} // Use the dynamic, filtered list
//           renderItem={renderBook}
//           keyExtractor={item => item._id || item.id} // Use _id OR id
//           numColumns={2}
//           contentContainerStyle={styles.bookList}
//           ListEmptyComponent={ // Show this if no books are found
//             <Text style={styles.emptyText}>No books found matching your search.</Text>
//           }
//         />
//       )}

//       {/* --- THIS IS THE NEW BOOK DETAIL MODAL --- */}
//       <Modal
//         animationType="slide"
//         transparent={true}
//         visible={selectedBook !== null} // The modal is visible if a book is selected
//         onRequestClose={() => setSelectedBook(null)} // For Android back button
//       >
//         {/* Pressable backdrop to close the modal */}
//         <Pressable 
//           style={styles.modalBackdrop} 
//           onPress={() => setSelectedBook(null)} 
//         />
        
//         <View style={styles.modalContent}>
//           {/* We check if selectedBook exists before trying to read its data */}
//           {selectedBook && (
//             <>
//               <Image 
//                 source={{ uri: selectedBook.imageUrl ? selectedBook.imageUrl : (selectedBook.image ? selectedBook.image : 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop') }} 
//                 style={styles.modalImage} 
//               />
//               <Text style={styles.modalTitle}>{selectedBook.title}</Text>
//               <Text style={styles.modalAuthor}>by {selectedBook.author}</Text>
              
//               <Text style={styles.modalDescription}>
//                 {selectedBook.description ? selectedBook.description : "A great book to read. This book is listed for sale or donation."}
//               </Text>

//               <View style={styles.modalPriceContainer}>
//                 <Text style={styles.modalPriceLabel}>Price</Text>
//                 <Text style={styles.modalPrice}>
//                   {selectedBook.type === 'donate' ? 'Donation' :
//                    (selectedBook.type === 'sell' ? `₹${selectedBook.price}` : selectedBook.price)
//                   }
//                 </Text>
//               </View>

//               <View style={styles.modalButtonContainer}>
//                 <TouchableOpacity style={styles.modalButtonPrimary}>
//                   <Text style={styles.modalButtonPrimaryText}>Buy Now</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.modalButtonOutline}>
//                   <Text style={styles.modalButtonOutlineText}>Exchange</Text>
//                 </TouchableOpacity>
//               </View>
//             </>
//           )}
//         </View>
//       </Modal>
//       {/* --- END OF MODAL --- */}

//     </SafeAreaView> // <-- This was your closing tag
   
//   );
// }

// --- Styles (with new styles added) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#bfd6ffff',
  },
  loaderContainer: { // New style
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: { // New style
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: 'gray',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerWelcome: {
    fontSize: 16,
    
  },
  headerUser: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  profilePic: {
    width: 50,
    height: 50,
    borderRadius: 25,
    color:'#fff',
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f3ff',
    borderRadius: 15,
    marginHorizontal: 20,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 50,
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  categoryList: {
    paddingLeft: 20,
    marginBottom: 20,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f3ff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 10,
  },
  categoryText: {
    marginLeft: 5,
    fontWeight: '600',
    color: '#3d353bff',
  },
  bookList: {
    paddingHorizontal: 20,
    paddingBottom: 18,
  },
  bookCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 10,
    marginBottom: 20,
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  bookImage: {
    marginLeft:4,
    marginTop:4,
    width: '95%',
    height: 220,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 10,
    resizeMode: 'cover',
    backgroundColor: '#eee' // Placeholder bg
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    marginHorizontal: 10,
  },
  bookAuthor: {
    fontSize: 14,
    color: 'gray',
    marginHorizontal: 10,
    marginBottom: 5,
  },
  bookPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#b52eb7ff',
    marginHorizontal: 10,
    marginBottom: 10,
  },
  // ... (your existing bookPrice style)

  // --- NEW MODAL STYLES ---
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dimmed background
  },
  modalContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 20,
  },
  modalImage: {
    width: 120,
    height: 180,
    borderRadius: 10,
    alignSelf: 'center',
    marginTop: -70, // Pulls the image "out" of the modal
    borderWidth: 4,
    borderColor: 'white',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    color: '#333',
  },
  modalAuthor: {
    fontSize: 16,
    color: 'gray',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalDescription: {
    fontSize: 15,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalPriceContainer: {
    backgroundColor: '#f5f3ff',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginBottom: 20,
  },
  modalPriceLabel: {
    fontSize: 14,
    color: 'gray',
  },
  modalPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6d28d9',
  },
  modalButtonContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  modalButtonPrimary: {
    flex: 1,
    backgroundColor: '#dd4e98ff',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
  },
  modalButtonPrimaryText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalButtonOutline: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#dd4e98ff',
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
  },
  modalButtonOutlineText: {
    color: '#dd4e98ff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // --- END MODAL STYLES ---
});