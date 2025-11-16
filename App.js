import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./screens/LoginScreen";
import AnimalsListScreen from "./screens/AnimalsListScreen";
import CreateAnimalScreen from "./screens/CreateAnimalScreen";
import EditAnimalScreen from "./screens/EditAnimalScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Animals" component={AnimalsListScreen} />
        <Stack.Screen name="CreateAnimal" component={CreateAnimalScreen} />
        <Stack.Screen name="EditAnimal" component={EditAnimalScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
