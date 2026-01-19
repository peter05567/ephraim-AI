import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function MessageInput({ onSend, disabled }) {
  const [text, setText] = useState('');
  const isDark = useColorScheme() === 'dark';

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Message..."
        placeholderTextColor={isDark ? '#888' : '#555'}
        style={[styles.input, { color: isDark ? '#fff' : '#000' }]}
        multiline
      />

      <TouchableOpacity onPress={handleSend} disabled={disabled}>
        <Ionicons
          name="send"
          size={22}
          color={disabled ? '#555' : '#3b82f6'}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'flex-end',
    borderWidth: 1,
    borderColor: '#222',
    borderTopRightRadius:30,
    borderTopLeftRadius:30,
    elevation:5,
  },
  input: {
    flex: 1,
    color: '#fff',
    maxHeight: 120,
    paddingRight: 12,
    paddingBottom: 12,
  },
});
