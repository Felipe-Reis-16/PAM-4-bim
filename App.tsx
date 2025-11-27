import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PaginaInicial from './componentes/Home';
import McQueen from './componentes/McQueen';
import Chick from './componentes/Chick';
import Mate from './componentes/Mate';
import Doc from './componentes/Doc';
import Luigi from './componentes/Luigi';
import Guido from './componentes/Guido';
import Sally from './componentes/Sally';
import Ramone from './componentes/Ramone';
import Fillmore from './componentes/Fillmore';
import King from './componentes/King';
import Dev from './componentes/Dev';

// CRIAR UM OBJETO, VARIAVEL, INSTANCIA
const stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer theme={DarkTheme}>
      <stack.Navigator initialRouteName="Home">
        <stack.Screen name="Home" component={PaginaInicial} />
        <stack.Screen name="McQueen" component={McQueen} />
        <stack.Screen name="Mate" component={Mate} />
        <stack.Screen name="Doc" component={Doc} />
        <stack.Screen name="Luigi" component={Luigi} />
        <stack.Screen name="Guido" component={Guido} />
        <stack.Screen name="Sally" component={Sally} />
        <stack.Screen name="Ramone" component={Ramone} />
        <stack.Screen name="Fillmore" component={Fillmore} />
        <stack.Screen name="Chick" component={Chick} />
        <stack.Screen name="King" component={King} />
        <stack.Screen
          name="Dev"
          component={Dev}
          options={{
            title: "Desenvolvedores",
            headerStyle: { backgroundColor: '#000' },
            headerTintColor: '#fff'
          }}
        />
      </stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
