import { Link } from 'expo-router';
import { View, Text } from 'react-native';
export default function Home(){
  return <View style={{padding:16,gap:8}}>
    <Text style={{fontSize:20,fontWeight:'bold'}}>Likkle Jamaica (Mobile)</Text>
    <Link href="/(auth)/auth">Auth</Link>
    <Link href="/merchant/new">Create Deal</Link>
  </View>;
}

/* Quick link to chat */
import { Link } from 'expo-router';
/* inside your component’s return add: */
// <Link href="/chat/ChatScreen">Open Chat</Link>
