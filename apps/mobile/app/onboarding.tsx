import { View, Text, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

export default function Onboarding(){
  const setRole = async (r: 'customer'|'seller')=>{
    await AsyncStorage.setItem('userRole', r);
    router.replace('/(tabs)');
  };
  return (
    <View style={{padding:24}}>
      <Text style={{fontSize:20, marginBottom:12}}>Choose your role</Text>
      <Button title='I am a Customer' onPress={()=>setRole('customer')} />
      <View style={{height:12}} />
      <Button title='I am a Seller' onPress={()=>setRole('seller')} />
    </View>
  );
}
