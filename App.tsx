import React from "react";

//NAVIGATION
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

//REDUX
import { Provider } from "react-redux";
import { store } from "./src/store/store";

//SCREENS

//STACK
import AuthStack from "./src/navigation/AuthStack";
import MainTabs from './src/navigation/MainTabs';

//REACT QUERY
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import HomeScreen from "./src/screens/HomeScreen";

const queryClient = new QueryClient();
const RootStack = createNativeStackNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer>
          <RootStack.Navigator screenOptions={{ headerShown: false }}>
            
            {/* 1. PAKET: KİMLİK DOĞRULAMA */}
            <RootStack.Screen name="Auth" component={AuthStack} />
            
            {/* 2. PAKET: İÇERİSİ (Artık tek bir Home sayfası değil, koca bir alt menü sistemi var!) */}
            <RootStack.Screen name="Home" component={MainTabs} />
            
          </RootStack.Navigator>
        </NavigationContainer>
      </QueryClientProvider>
    </Provider>
  );
}
