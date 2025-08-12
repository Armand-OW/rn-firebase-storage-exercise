// TODO: Upload Image to Buckets
import { Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { storage, db } from '../firebase';

export type Memory = { id: string; title: string; imageUrl: string; createdAt?: any };

export async function pickImage() {
  const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!perm.granted && Platform.OS !== 'web') throw new Error('Photos permission denied');

  const res = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [4, 3],
    quality: 1,
  });

  if (res.canceled) return null;
  return res.assets?.[0]?.uri ?? null;
}

export async function uploadAndSave(localUri: string, title: string) {
  const name = `${Date.now()}-${title.replace(/\s+/g, '-').toLowerCase()}.jpg`;
  const r = ref(storage, `memories/${name}`);

  const blob = await (await fetch(localUri)).blob();
  await uploadBytes(r, blob, { contentType: 'image/jpeg' });

  const url = await getDownloadURL(r);

  await addDoc(collection(db, 'images'), {
    title,
    imageUrl: url,
    createdAt: serverTimestamp(),
  });

  return url;
}

export function watchImages(cb: (items: Memory[]) => void) {
  const q = query(collection(db, 'images'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snap) => {
    const items: Memory[] = [];
    snap.forEach((d) => items.push({ id: d.id, ...(d.data() as any) }));
    cb(items);
  });
}