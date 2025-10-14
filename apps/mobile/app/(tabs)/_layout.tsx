import { Tabs } from 'expo-router';
export default function TabsLayout(){
  return (
    <Tabs>
      <Tabs.Screen name='index' options={{ title:'Home' }} />
      <Tabs.Screen name='deals' options={{ title:'Deals' }} />
      <Tabs.Screen name='scan' options={{ title:'Scan' }} />
      <Tabs.Screen name='chat' options={{ title:'Chat' }} />
      <Tabs.Screen name='profile' options={{ title:'Profile' }} />
    </Tabs>
  );
}
