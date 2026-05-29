import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Principal from './src/Telas/Principal';
import Futebol from './src/Telas/Futebol';
import Lutas from './src/Telas/Lutas';
import Bebidas from './src/Telas/Bebidas';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />

      <Stack.Navigator initialRouteName="Principal">

        <Stack.Screen
          name="Principal"
          component={Principal}
          options={{
            title: 'SportsApp',
            headerStyle: { backgroundColor: '#1a7a1a' },
            headerTintColor: '#fff',
          }}
        />

        <Stack.Screen
          name="Futebol"
          component={Futebol}
          options={{
            title: 'Futebol',
            headerStyle: { backgroundColor: '#0d5c0d' },
            headerTintColor: '#fff',
          }}
        />

        <Stack.Screen
          name="Lutas"
          component={Lutas}
          options={{
            title: 'Lutas',
            headerStyle: { backgroundColor: '#cc3300' },
            headerTintColor: '#fff',
          }}
        />

        <Stack.Screen
          name="Bebidas"
          component={Bebidas}
          options={{
            title: 'Bebidas Esportivas',
            headerStyle: { backgroundColor: '#005f99' },
            headerTintColor: '#fff',
          }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
