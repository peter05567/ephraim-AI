import { StyleSheet, Text, View, KeyboardAvoidingView } from 'react-native'
import React, { useEffect, useState } from 'react'
import { TouchableOpacity, TextInput } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import TypingText from '@/components/TypingText'
import { useColorScheme } from '@/hooks/use-color-scheme'
import { router } from 'expo-router'
import { auth,db } from '@/utils/firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { addDoc, collection } from 'firebase/firestore'


export default function signup() {
  
  const isDark = useColorScheme() === 'dark'

  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  
  const  handleSignUp = async () => {
   if (!email || !password) {
      console.log('Email and password are required');
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      user.displayName = username;
      console.log('User signed up:', user);
      //add to database
      await addDoc(collection(db, 'users'), {
        uid: user.uid,
        email: user.email,
        username: user.displayName,
      });
      setLoading(false);
      router.replace('/'); // navigate to home after sign-up
    } catch (error) {
      console.error('Error signing up:', error.message);
    }
  };


  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
    <View style={[styles.container, { backgroundColor: isDark ? '#000' : '#f5f5f5' }]}>
      <View style={[styles.textContainer, { backgroundColor: isDark ? '#000' : '#f5f5f5' }]}>
        <TypingText texts={['Welcome to Ephraim\'s AI', 'Sign Up to continue']} />
      </View>

      <View style={[styles.buttonContainer, { backgroundColor: isDark ? 'grey' : 'blue' }]}>
        <TextInput
          style={[styles.input, { backgroundColor: isDark ? '#333' : '#fff' }]}
          placeholder="Username"
          placeholderTextColor={isDark ? '#fff' : '#000'}
          autoCapitalize="none"
          onChangeText={setUsername}
        />
        <TextInput
          style={[styles.input, { backgroundColor: isDark ? '#333' : '#fff' }]}
          placeholder="Email"
          placeholderTextColor={isDark ? '#fff' : '#000'}
          keyboardType="email-address"
          autoCapitalize="none"
          onChangeText={setEmail}
        />

        <TextInput
          style={[styles.input, { backgroundColor: isDark ? '#333' : '#fff' }]}
          placeholder="Password"
          placeholderTextColor={isDark ? '#fff' : '#000'}
          secureTextEntry
          autoCapitalize="none"
          onChangeText={setPassword}
        />
        <TouchableOpacity style={[styles.button, { backgroundColor: isDark ? '#333' : '#fff' }]} onPress={handleSignUp}>
          {loading ? <Text>Loading...</Text> : <Text style={[styles.buttonText, { color: isDark ? '#fff' : '#000' }]}>Sign Up</Text>}
        </TouchableOpacity>
        <Text style={{ color: isDark ? '#fff' : '#f5f5f5', marginTop: 20 }}>
          Already have an account? <Text style={{ color: isDark ? '#fff' : '#f5f5f5' }} onPress={() => router.push('login')}>Login</Text>
        </Text>
      </View>
    </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden', // 🔑 ensures no gaps show
    backgroundColor: '#f5f5f5',
  },

  textContainer: {
    width: '100%',
    height: '60%',
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonContainer: {
    width: '100%',
    height: '40%',
    backgroundColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',

    // Rounded corners only here
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },

  button: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    elevation: 5,
    alignItems: 'center',
    width: '80%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    width: '80%',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor:  '#000',
    marginBottom: 12,
  },
});


