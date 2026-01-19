import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function Header({ onMenu }) {
    const isdark=useColorScheme()==='dark'
  return (
    <View style={[styles.header]}>
      <TouchableOpacity onPress={onMenu}>
        {
            isdark?
            <Ionicons name="menu" size={26} color="#fff" />:
            <Ionicons name="menu" size={26} color="#000" />
        }
      </TouchableOpacity>

      <Text style={[styles.title,{color:isdark?'#fff':'#000'}]}>My AI</Text>

      <View style={{ width: 26 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height:100 ,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop:40,
    borderBottomLeftRadius:40,
    borderBottomRightRadius:40,
    borderWidth:1
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
