import { View, Text, StyleSheet } from 'react-native';

export default function ChatBubble({ role, text }) {
  const isUser = role === 'user';

  return (
    <View style={[styles.bubble, isUser ? styles.user : styles.ai]}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '80%',
    marginVertical: 6,
    padding: 12,
    borderRadius: 12,
  },
  user: {
    alignSelf: 'flex-end',
    backgroundColor: '#3b82f6',
  },
  ai: {
    alignSelf: 'flex-start',
    backgroundColor: '#2a2a2a',
  },
  text: {
    color: '#fff',
  },
});
