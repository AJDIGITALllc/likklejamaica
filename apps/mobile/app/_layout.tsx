import { Stack } from 'expo-router';
import { Image, View } from 'react-native';

function LogoTitle() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Image 
        source={require('../assets/logo.png')} 
        style={{ width: 120, height: 40 }} 
        resizeMode="contain"
      />
    </View>
  );
}

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#000' },
        headerTintColor: '#FED100',
        headerTitle: () => <LogoTitle />,
      }}
    />
  );
}
