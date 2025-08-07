import { StyleSheet, Text, TextInput, TouchableOpacity, View, Button, Image } from 'react-native'
import React, { useState } from 'react'
import * as ImagePicker from 'expo-image-picker'; // <-- import image picker (from docs)
import { uploadImageToBucket } from '../services/BucketService';

const AddScreen = () => {

  const [title, setTitle] = useState<string>('')
  // Here we create a state variable to hold the image URI (from docs)
  const [image, setImage] = useState<string | null>(null)

  // here is our image picker function (from docs)
  // function to pick an image
  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: false,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    console.log(result);

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    //upload image to bucket and then save the memory to firestore
    if (!image) {
        console.warn("No image selected...");
        return;
    }
    const imageUrl = await uploadImageToBucket(image, `memory-${title}-${Date.now()}.jpg`);
    console.log("Image uploaded to bucket:", imageUrl);
    // TODO: 1. Save this imageURL in Firestore with the title of the memory
  }

  return (
    <View style={styles.container}>
        <TextInput
            style={styles.inputField}
            placeholder="Memory Title"
            onChangeText={newText => setTitle(newText)}
            defaultValue={title}
        />

        {/* Upload Image */}
        <Button title="Pick an image" onPress={pickImage} />

        {image && (
          <Image
            source={{ uri: image }}
            style={{ width: 200, height: 200, marginTop: 20 }}
          />
        )}

        <TouchableOpacity style={styles.button} onPress={handleSave} >
            <Text style={styles.buttonText}>Add Memory</Text>
        </TouchableOpacity> 
    </View>
  )
}
//that's all of it...

export default AddScreen

const styles = StyleSheet.create({
    container: {
        padding: 20
    },
    inputField: {
        borderWidth: 2,
        borderColor: 'black',
        marginTop: 15,
        padding: 10
    },
    button: {
        backgroundColor: "green",
        textAlign: 'center',
        padding: 15,
        marginTop: 30
    },
    buttonText: {
        textAlign: 'center',
        color: 'white'
    },
})