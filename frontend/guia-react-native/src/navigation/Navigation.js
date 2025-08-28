import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';

import Home from '../screens/Home'
import Add from '../screens/Add'

const Stack = createStackNavigator();

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          gestureEnabled: true,
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS, //Slide Animation
        }}
      >
        <Stack.Screen name="Home" component={Home} options={{title:'Home'}} />
        <Stack.Screen name="Add" component={Add} options={{presentation:'modal', title:'Agregar productos'}}/>

      </Stack.Navigator>
    </NavigationContainer>
  );
}