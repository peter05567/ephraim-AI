import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';



export default function ChatDrawer({ visible, chats, onNewChat, onOpenChat, onClose, deleteChat, onLogout }) {
  const isDark = useColorScheme() === 'dark';
  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <View style={[styles.drawer, { backgroundColor: isDark ? '#121212' : '#fff' }]}>
        <TouchableOpacity onPress={onNewChat} style={styles.newChat}>
          <Text style={styles.newChatText}>＋ New Chat</Text>
        </TouchableOpacity>


        <FlatList
          data={chats}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity onPress={() => onOpenChat(item.id)} style={styles.chatItem}>
                <Text numberOfLines={1} style={[styles.chatTitle, { color: isDark ? '#fff' : '#000' }]}>
                  {item.title}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity onPress={() => deleteChat(item.id)} style={styles.delete}>
                <Ionicons name="trash" size={24} color={isDark ? '#fff' : '#000'} />
              </TouchableOpacity>
            </View>
          )}
        />

        
        <TouchableOpacity style={styles.settings} onPress={onLogout}>
          <Ionicons name="log-out" size={24} color={isDark ? '#fff' : '#000'} />
        </TouchableOpacity>

        <TouchableOpacity onPress={onClose} style={styles.close}>
          <Text style={[styles.closeText, { color: isDark ? '#fff' : '#000' }]}>Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

//Add delete style in StyleSheet for visual consistency with other components
const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  drawer: {
    width: '70%',
    height: '100%',
    paddingHorizontal: 16,
    paddingTop: 50,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
  },
  newChat: {
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#1f1f1f',
    marginBottom: 16,
  },
  newChatText: {
    color: '#fff',
    fontWeight: '600',
  },
  chatItem: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  chatTitle: {
    fontSize: 14,
  },
  close: {
    marginVertical: 20,
    alignItems: 'center',
  },
  settings: {
    marginVertical: 70,
    //alignItems: 'center',
    backgroundColor:  '#f0f0f0',
    padding: 10,
    borderRadius: 8,
  },
  delete: {
    marginLeft: 10,
  },
});
