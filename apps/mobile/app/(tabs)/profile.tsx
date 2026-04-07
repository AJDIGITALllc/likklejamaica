import { View, Text } from 'react-native';
import { Link } from 'expo-router';
export default function Profile(){ return <View style={{padding:12}}><Text style={{fontSize:18}}>Profile</Text><Link href='/onboarding'>Switch Role</Link></View>; }
