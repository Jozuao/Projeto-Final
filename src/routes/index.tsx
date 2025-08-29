import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import { useAuth } from '../contexts/AuthContext';
import SignIn from '../pages/SignIn';
import Welcome from '../pages/Welcome';
import Rooms from '../pages/Rooms';
import Login from '../routes/index';
import Cadastro from "../screens/Cadastro";
import Instrutores from "../screens/Instrutores";
import Agendamento from "../screens/Agendamento";

const Stack = createNativeStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={Welcome} />
      <Stack.Screen name="SignIn" component={SignIn} />
      <Stack.Screen name="Login" component={Login} options={{ title: "Login" }} />
      <Stack.Screen name="Cadastro" component={Cadastro} options={{ title: "Cadastro" }} />
      <Stack.Screen name="Instrutores" component={Instrutores} options={{ title: "Instrutores" }} />
      <Stack.Screen name="Agendamento" component={Agendamento} options={{ title: "Agendamento" }} />
    </Stack.Navigator>
  );
}

function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Rooms" component={Rooms} />
    </Stack.Navigator>
  );
}

export default function Routes() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }


  return isAuthenticated ? <AppStack /> : <AuthStack />;
}