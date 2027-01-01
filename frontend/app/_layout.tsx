import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AuthProvider, useAuth } from "../src/context/AuthContext";

function RootNavigator() {
  const { salarie, loading } = useAuth();

  if (loading) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!salarie}>
      <Stack.Screen name="auth" />
      </Stack.Protected>
        
        <Stack.Screen
          name="account/information"
          options={{ headerShown: true, title: "", headerBackTitle: "Retour" }}
        />
        <Stack.Screen
          name="account/vehicles"
          options={{ headerShown: true, title: "", headerBackTitle: "Retour" }}
        />
        <Stack.Screen
          name="account/add-vehicle"
          options={{ headerShown: true, title: "", headerBackTitle: "Retour" }}
        />
        <Stack.Screen
          name="account/schedule"
          options={{ headerShown: true, title: "", headerBackTitle: "Retour" }}
        />

       <Stack.Protected guard={!!salarie}>

        <Stack.Screen name="(tabs)" />

        <Stack.Screen
          name="trips/publish"
          options={{ headerShown: true, title: "", headerBackTitle: "Retour" }}
        />

        <Stack.Screen
          name="trips/[id]"
          options={{ headerShown: true, title: "Trajet", headerBackTitle: "Retour" }}
        />
       
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <RootNavigator />
    </AuthProvider>
  );
}