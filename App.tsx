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

//REACT QUERY
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import HomeScreen from "./src/screens/HomeScreen";

const queryClient = new QueryClient();
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer>
          <Stack.Navigator>
            {/* 1. PAKET: KİMLİK DOĞRULAMA (Login, Signup, ForgotPassword bunun içinde yaşıyor) */}
            <Stack.Screen
              name="Auth"
              component={AuthStack}
              options={{ headerShown: false }}
            />

            {/* 2. PAKET: ANA UYGULAMA (Home, Map, Profile vb. buraya gelecek) */}
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ headerShown: false }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </QueryClientProvider>
    </Provider>
  );
}
