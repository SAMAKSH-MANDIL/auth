import { View, Text, SafeAreaView, TouchableOpacity, Button, TextInput } from 'react-native';
import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'expo-router';
import { auth } from '@/firebaseConfig';
import type { FirebaseAuthTypes } from '@react-native-firebase/auth';

const Index = () => {
  const pathname = usePathname();
  const router = useRouter();

  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [confirm, setConfirm] = useState<FirebaseAuthTypes.ConfirmationResult | null>(null);
  const [code, setCode] = useState('');

  // Handle user state changes
  function onAuthStateChanged(user: FirebaseAuthTypes.User | null) {
    setUser(user);
    if (initializing) setInitializing(false);
  }

  useEffect(() => {
    const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
    return subscriber; // unsubscribe on unmount
  }, []);

  useEffect(() => {
    if (pathname === '/firebaseauth/link') router.back();
  }, [pathname]);

  // Sign in with phone
  async function signInWithPhoneNumber(phoneNumber: string) {
    try {
      const confirmation = await auth().signInWithPhoneNumber(phoneNumber);
      setConfirm(confirmation);
    } catch (error) {
      console.log('Error signing in', error);
    }
  }

  // Confirm OTP code
  async function confirmCode() {
    try {
      if (confirm) await confirm.confirm(code);
    } catch (error) {
      console.log('Invalid code', error);
    }
  }

  if (initializing) return null;

  if (!user) {
    if (!confirm) {
      return (
        <SafeAreaView style={{ marginBottom: 30 }}>
          <TouchableOpacity
            onPress={() => signInWithPhoneNumber('+18054347229')}
            style={{ borderColor: 'red', borderWidth: 1, marginTop: 100, padding: 10 }}
          >
            <Text>Sign In</Text>
          </TouchableOpacity>
        </SafeAreaView>
      );
    }

    return (
      <SafeAreaView style={{ padding: 20 }}>
        <TextInput
          value={code}
          onChangeText={text => setCode(text)}
          style={{ borderColor: 'red', borderWidth: 1, marginBottom: 10, padding: 8 }}
          placeholder="Enter OTP"
        />
        <Button title="Confirm Code" onPress={confirmCode} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ padding: 20 }}>
      <Text style={{ marginBottom: 10 }}>Welcome {user.email ?? user.phoneNumber}</Text>
      <Button title="Sign Out" onPress={() => auth().signOut()} />
    </SafeAreaView>
  );
};

export default Index;
