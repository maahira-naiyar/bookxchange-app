// // 

// import React, { useState, useEffect } from 'react';
// import {
//   StyleSheet, Text, View, SafeAreaView, TextInput,
//   TouchableOpacity, Alert, ActivityIndicator,
//   KeyboardAvoidingView, Platform, ScrollView, Switch,
//   Image // 1. Import Image
// } from 'react-native';
// import * as ImagePicker from 'expo-image-picker'; // 2. Import ImagePicker

// // -----------------------------------------------------------------
// const BACKEND_URL = 'http://192.168.1.5:5000'; // <-- Use your laptop's IP!
// // -----------------------------------------------------------------

// export default function AddBookScreen({ navigation }) {
//   // Form state
//   const [title, setTitle] = useState('');
//   const [author, setAuthor] = useState('');
//   const [condition, setCondition] = useState('good');
//   const [bookType, setBookType] = useState('donate');
//   const [price, setPrice] = useState('');
//   const [description, setDescription] = useState('');
//   const [image, setImage] = useState(null); // 3. State for the image URI
//   const [isLoading, setIsLoading] = useState(false);

//   // 4. Ask for permissions when the screen loads
//   useEffect(() => {
//     (async () => {
//       if (Platform.OS !== 'web') {
//         // Ask for Gallery permissions
//         const { status: galleryStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();
//         if (galleryStatus !== 'granted') {
//           alert('Sorry, we need camera roll permissions to make this work!');
//         }
        
//         // Ask for Camera permissions
//         const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
//         if (cameraStatus !== 'granted') {
//           alert('Sorry, we need camera permissions to make this work!');
//         }
//       }
//     })();
//   }, []);

//   // 5. Function to pick an image from the gallery
//   const pickImage = async () => {
//     let result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       allowsEditing: true,
//       aspect: [2, 3], // Aspect ratio for book covers
//       quality: 0.5,
//     });

//     if (!result.canceled) {
//       setImage(result.assets[0].uri);
//     }
//   };

//   // 6. Function to take a picture with the camera
//   const takePicture = async () => {
//     let result = await ImagePicker.launchCameraAsync({
//       allowsEditing: true,
//       aspect: [2, 3],
//       quality: 0.5,
//     });

//     if (!result.canceled) {
//       setImage(result.assets[0].uri);
//     }
//   };

//   const handleSubmit = async () => {
//     // ... (your existing submit logic) ...
    
//     // FOR NOW: We'll just log the image URI.
//     // The *next* step is to learn how to upload this file to a server.
//     if (image) {
//       console.log('Image to upload:', image);
//     } else {
//       Alert.alert('Reminder', 'You can also add a photo of your book!');
//     }
    
//     // ... (rest of your submit logic) ...
//     if (!title || !author) {
//       Alert.alert('Error', 'Please fill in at least the Title and Author.');
//       return;
//     }
//     setIsLoading(true);

//     try {
//       const response = await fetch(`${BACKEND_URL}/api/books/add`, {
//         // ... (rest of fetch config) ...
//       });
//       // ... (rest of try/catch) ...
//     } catch (error) {
//       // ...
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <KeyboardAvoidingView
//         behavior={Platform.OS === "ios" ? "padding" : "height"}
//         style={styles.keyboardView}
//       >
//         <ScrollView contentContainerStyle={styles.scrollView}>
//           <Text style={styles.title}>Add Your Book</Text>
//           <Text style={styles.subtitle}>Fill in the details to list your book.</Text>
          
//           <View style={styles.form}>
//             {/* 7. New Image Upload UI */}
//             <Text style={styles.label}>Book Photo*</Text>
//             <TouchableOpacity style={styles.imageUploader} onPress={pickImage}>
//               {image ? (
//                 // Show the selected image
//                 <Image source={{ uri: image }} style={styles.bookImage} />
//               ) : (
//                 // Show the placeholder
//                 <View style={styles.imagePlaceholder}>
//                   <Text style={styles.imagePlaceholderText}>📤</Text>
//                   <Text style={styles.imagePlaceholderText}>Tap to choose from gallery</Text>
//                 </View>
//               )}
//             </TouchableOpacity>
            
//             {/* 8. New "Take Picture" Button */}
//             <TouchableOpacity style={styles.outlineButton} onPress={takePicture}>
//               <Text style={styles.outlineButtonText}>Take a Picture</Text>
//             </TouchableOpacity>

//             {/* Title */}
//             <Text style={styles.label}>Book Title*</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="e.g., The Great Gatsby"
//               value={title}
//               onChangeText={setTitle}
//               placeholderTextColor="#999"
//             />
            
//             {/* Author */}
//             <Text style={styles.label}>Author*</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="e.g., F. Scott Fitzgerald"
//               value={author}
//               onChangeText={setAuthor}
//               placeholderTextColor="#999"
//             />
            
//             {/* Book Type (Donate/Sell) */}
//             <View style={styles.switchContainer}>
//               <Text style={bookType === 'donate' ? styles.switchLabelActive : styles.switchLabel}>
//                 Donate
//               </Text>
//               <Switch
//                 trackColor={{ false: "#d1fae5", true: "#fef3c7" }}
//                 thumbColor={bookType === 'sell' ? "#f59e0b" : "#10b981"}
//                 onValueChange={() => setBookType(bookType === 'donate' ? 'sell' : 'donate')}
//                 value={bookType === 'sell'}
//               />
//               <Text style={bookType === 'sell' ? styles.switchLabelActive : styles.switchLabel}>
//                 Sell
//               </Text>
//             </View>

//             {/* Price (Only show if bookType is 'sell') */}
//             {bookType === 'sell' && (
//               <>
//                 <Text style={styles.label}>Price (₹)*</Text>
//                 <TextInput
//                   style={styles.input}
//                   placeholder="e.g., 299"
//                   value={price}
//                   onChangeText={setPrice}
//                   keyboardType="numeric"
//                   placeholderTextColor="#999"
//                 />
//               </>
//             )}

//             {/* Description */}
//             <Text style={styles.label}>Description</Text>
//             <TextInput
//               style={[styles.input, styles.textarea]}
//               placeholder="Optional: add notes on condition, edition..."
//               value={description}
//               onChangeText={setDescription}
//               multiline
//               numberOfLines={4}
//               placeholderTextColor="#999"
//             />
            
//             {/* Submit Button */}
//             <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={isLoading}>
//               {isLoading ? (
//                 <ActivityIndicator color="white" />
//               ) : (
//                 <Text style={styles.buttonText}>List My Book</Text>
//               )}
//             </TouchableOpacity>
//           </View>
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// }

// // --- Styles (with new styles added) ---
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   keyboardView: {
//     flex: 1,
//   },
//   scrollView: {
//     flexGrow: 1,
//     padding: 24,
//   },
//   title: {
//     fontSize: 34,
//     fontWeight: '800',
//     color: '#263238',
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: '#64748b',
//     marginBottom: 32,
//   },
//   form: {
//     width: '100%',
//   },
//   label: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 8,
//   },
//   input: {
//     backgroundColor: '#f5f3ff',
//     paddingVertical: 16,
//     paddingHorizontal: 20,
//     borderRadius: 12,
//     fontSize: 16,
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: '#e2e8f0',
//     color: '#333',
//   },
//   textarea: {
//     height: 120,
//     textAlignVertical: 'top',
//   },
//   // --- New Image Uploader Styles ---
//   imageUploader: {
//     height: 250,
//     width: '100%',
//     backgroundColor: '#f5f3ff',
//     borderRadius: 12,
//     borderWidth: 2,
//     borderColor: '#e2e8f0',
//     borderStyle: 'dashed',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 10,
//     overflow: 'hidden', // To contain the image
//   },
//   imagePlaceholder: {
//     alignItems: 'center',
//   },
//   imagePlaceholderText: {
//     fontSize: 16,
//     color: '#64748b',
//   },
//   bookImage: {
//     width: '100%',
//     height: '100%',
//     resizeMode: 'cover',
//   },
//   outlineButton: {
//     backgroundColor: 'transparent',
//     paddingVertical: 12,
//     borderRadius: 30,
//     alignItems: 'center',
//     marginBottom: 20,
//     borderWidth: 1.5,
//     borderColor: '#6d28d9',
//   },
//   outlineButtonText: {
//     color: '#6d28d9',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   // --- End New Styles ---
//   switchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginVertical: 20,
//   },
//   switchLabel: {
//     fontSize: 18,
//     color: 'grey',
//     marginHorizontal: 15,
//   },
//   switchLabelActive: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#6d28d9',
//     marginHorizontal: 15,
//   },
//   button: {
//     backgroundColor: '#6d28d9',
//     paddingVertical: 18,
//     borderRadius: 30,
//     alignItems: 'center',
//     marginTop: 10,
//     shadowColor: "#6d28d9",
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 6,
//     elevation: 8,
//   },
//   buttonText: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
// });




import React, { useState, useEffect } from 'react';
import {
  StyleSheet, Text, View, TextInput,
  TouchableOpacity, Alert, ActivityIndicator,
  KeyboardAvoidingView, Platform, ScrollView, Switch,
  Image
} from 'react-native';
// 1. FIX FOR WARNING: Import from 'react-native-safe-area-context'
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';

// -----------------------------------------------------------------
const BACKEND_URL = 'http://bookxchange-backend-production.up.railway.app'; // <-- Use your laptop's IP!
// -----------------------------------------------------------------

export default function AddBookScreen({ navigation }) {
  // ... (your state variables are all fine) ...
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [condition, setCondition] = useState('good');
  const [bookType, setBookType] = useState('donate');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      // ... (your permission logic is fine) ...
    })();
  }, []);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      // 2. FIX FOR WARNING: Use new MediaType
      mediaTypes: ImagePicker.MediaType.Images,
      allowsEditing: true,
      aspect: [2, 3],
      quality: 0.5,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const takePicture = async () => {
    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [2, 3],
      quality: 0.5,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // --- 3. FIX FOR "GIBBERISH" UPLOAD: New HandleSubmit ---
  const handleSubmit = async () => {
    if (!title || !author) {
      Alert.alert('Error', 'Please fill in at least the Title and Author.');
      return;
    }
    if (!image) {
      Alert.alert('Error', 'Please add a photo of your book.');
      return;
    }
    
    setIsLoading(true);

    // This is the correct way to build FormData in React Native
    const formData = new FormData();
    
    // Append all the text fields
    formData.append('title', title);
    formData.append('author', author);
    formData.append('condition', condition);
    formData.append('bookType', bookType);
    formData.append('price', bookType === 'sell' ? price : '');
    formData.append('description', description);

    // This is the robust way to append the file
    const localUri = image;
    const filename = localUri.split('/').pop();
    
    // Find the file extension
    const match = /\.(\w+)$/.exec(filename);
    // Set a default type if no extension is found
    const type = match ? `image/${match[1]}` : `image/jpeg`;

    // Append the file with the correct 'name' and 'type'
    // This is what multer on your backend is looking for
    formData.append('image', { uri: localUri, name: filename, type });

    try {
      const response = await fetch(`${BACKEND_URL}/api/books/add`, {
        method: 'POST',
        body: formData,
        // We do NOT set the header manually.
        // Let fetch() do it automatically from the FormData.
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Success!', 'Your book has been listed.');
        // Reset form and go back to Home
        setTitle('');
        setAuthor('');
        setImage(null);
        setPrice('');
        setDescription('');
        navigation.navigate('Home');
      } else {
        Alert.alert('Upload Failed', data.message);
      }

    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Could not connect to server.');
    } finally {
      setIsLoading(false);
    }
  };

  // --- RETURN (UI) ---
  // No changes to your UI, just the logic
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollView}>
          <Text style={styles.title}>Add Your Book</Text>
          <Text style={styles.subtitle}>Fill in the details to list your book.</Text>
          
          <View style={styles.form}>
            {/* Image Upload UI */}
            <Text style={styles.label}>Book Photo*</Text>
            <TouchableOpacity style={styles.imageUploader} onPress={pickImage}>
              {image ? (
                <Image source={{ uri: image }} style={styles.bookImage} />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <Text style={styles.imagePlaceholderText}>📤</Text>
                  <Text style={styles.imagePlaceholderText}>Tap to choose from gallery</Text>
                </View>
              )}
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.outlineButton} onPress={takePicture}>
              <Text style={styles.outlineButtonText}>Take a Picture</Text>
            </TouchableOpacity>

            {/* ... (rest of your form inputs are all fine) ... */}
            <Text style={styles.label}>Book Title*</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., The Great Gatsby"
              value={title}
              onChangeText={setTitle}
              placeholderTextColor="#999"
            />
            
            <Text style={styles.label}>Author*</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., F. Scott Fitzgerald"
              value={author}
              onChangeText={setAuthor}
              placeholderTextColor="#999"
            />
            
            <View style={styles.switchContainer}>
              <Text style={bookType === 'donate' ? styles.switchLabelActive : styles.switchLabel}>
                Donate
              </Text>
              <Switch
                trackColor={{ false: "#d1fae5", true: "#fef3c7" }}
                thumbColor={bookType === 'sell' ? "#f59e0b" : "#10b981"}
                onValueChange={() => setBookType(bookType === 'donate' ? 'sell' : 'donate')}
  value={bookType === 'sell'}
              />
              <Text style={bookType === 'sell' ? styles.switchLabelActive : styles.switchLabel}>
                Sell
              </Text>
            </View>

            {bookType === 'sell' && (
              <>
                <Text style={styles.label}>Price (₹)*</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 299"
                  value={price}
                  onChangeText={setPrice}
                  keyboardType="numeric"
                  placeholderTextColor="#999"
                />
              </>
            )}

            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.textarea]}
              placeholder="Optional: add notes on condition, edition..."
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              placeholderTextColor="#999"
            />
            
            <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={isLoading}>
              {isLoading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.buttonText}>List My Book</Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ... (your existing styles are all fine) ...
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#bfd6ffff',
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flexGrow: 1,
    padding: 24,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#263238',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 32,
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f3f7ffff',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    color: '#333',
  },
  textarea: {
    height: 120,
    textAlignVertical: 'top',
  },
  imageUploader: {
    height: 250,
    width: '100%',
    backgroundColor: '#f3f5ffff',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    overflow: 'hidden',
  },
  imagePlaceholder: {
    alignItems: 'center',
  },
  imagePlaceholderText: {
    fontSize: 16,
    color: '#64748b',
  },
  bookImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  outlineButton: {
    backgroundColor: 'transparent',
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1.5,
    borderColor: '#4528d9ff',
  },
  outlineButtonText: {
    color: '#3728d9ff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  switchLabel: {
    fontSize: 18,
    color: 'grey',
    marginHorizontal: 15,
  },
  switchLabelActive: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6d28d9',
    marginHorizontal: 15,
  },
  button: {
    backgroundColor: '#ea7197ff',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: "#6d28d9",
    shadowOffset: { width: 0, height: 4 },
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