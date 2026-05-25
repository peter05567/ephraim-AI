import { View, FlatList, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useState, useEffect } from 'react';
import Header from '../components/Header';
import ChatDrawer from '../components/ChatDrawer';
import ChatBubble from '../components/ChatBubble';
import MessageInput from '../components/MessageInput';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth,db } from '@/utils/firebase';
import { signOut } from 'firebase/auth';

export default function ChatScreen() {
  const [chats, setChats] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  /* Load chats */
  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem('chats');
      if (stored) setChats(JSON.parse(stored));
    })();
  }, []);

  /* Save chats */
  useEffect(() => {
    AsyncStorage.setItem('chats', JSON.stringify(chats));
  }, [chats]);

  /* Auto-create first chat */
  useEffect(() => {
    if (!currentChatId && chats.length === 0) {
      createNewChat();
    }
  }, [chats]);

  const createNewChat = () => {
    const newChat = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: Date.now(),
    };
    setChats(prev => [newChat, ...prev]);
    setCurrentChatId(newChat.id);
    setDrawerOpen(false);
  };

  const openChat = (id) => {
    setCurrentChatId(id);
    setDrawerOpen(false);
  };
  
  const deleteChat = (id) => {
    setChats(prev => prev.filter(chat => chat.id !== id));
    if (currentChatId === id) setCurrentChatId(null);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      //router.replace('/login'); // navigate to login after logout
    } catch (error) {
      console.error('Error logging out:', error.message);
    }
  };


  const sendMessage = (text) => {
    if (!currentChatId) return;

    setChats(prev =>
      prev.map(chat => {
        if (chat.id !== currentChatId) return chat;

        const isFirst = chat.messages.length === 0;

        return {
          ...chat,
          title: isFirst ? text.slice(0, 30) : chat.title,
          messages: [
            ...chat.messages,
            { role: 'user', content: text },
          ],
        };
      })
    );
  };

  const currentChat = chats.find(c => c.id === currentChatId);

  return (  
    <View style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Header onMenu={() => setDrawerOpen(true)} />

        <FlatList
          data={currentChat?.messages || []}
          keyExtractor={(_, i) => i.toString()}
          renderItem={({ item }) => (
            <ChatBubble role={item.role} text={item.content} />
          )}
          contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        />

        <MessageInput onSend={sendMessage} />

        <ChatDrawer
          visible={drawerOpen}
          chats={chats}
          onNewChat={createNewChat}
          onOpenChat={openChat}
          onClose={() => setDrawerOpen(false)}
          deleteChat={deleteChat}
          onLogout={handleLogout}
        />
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
