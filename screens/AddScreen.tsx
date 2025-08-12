import { StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import React, { useState } from 'react';
import { pickImage, uploadAndSave } from '../services/BucketService';

const AddScreen = () => {
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);

  const onAdd = async () => {
    const t = title.trim();
    if (!t) { Alert.alert('Missing title', 'Please enter a title.'); return; }
    try {
      setSaving(true);
      const uri = await pickImage();
      if (!uri) return;
      await uploadAndSave(uri, t);
      setTitle('');
      Alert.alert('Uploaded', 'Your image has been uploaded!');
    } catch (e: any) {
      Alert.alert('Upload failed', e?.message ?? 'Try again later.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
        <TextInput
            style={styles.inputField}
            placeholder="Memory Title"
            onChangeText={newText => setTitle(newText)}
            defaultValue={title}
        />
        <TouchableOpacity style={styles.button} onPress={onAdd} disabled={saving}>
            <Text style={styles.buttonText}>{saving ? 'Uploading…' : 'Add Memory'}</Text>
        </TouchableOpacity> 
    </View>
  );
};

export default AddScreen;

const styles = StyleSheet.create({
    container: { padding: 20 },
    inputField: { borderWidth: 2, borderColor: 'black', marginTop: 15, padding: 10 },
    button: { backgroundColor: 'green', textAlign: 'center', padding: 15, marginTop: 30 },
    buttonText: { textAlign: 'center', color: 'white' },
});
