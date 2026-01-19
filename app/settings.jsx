import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function settings({ setChats, setCurrentChatId }) {
  const deleteAllChats = async () => {
    await AsyncStorage.removeItem('chats');
    setChats([]);
    setCurrentChatId(null);
  };
  return (
    <View style={styles.container}>
      
      <TouchableOpacity style={styles.button} onPress={() => deleteAllChats()}>
        <Text style={styles.buttonText}>Delete All Chats</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
})
