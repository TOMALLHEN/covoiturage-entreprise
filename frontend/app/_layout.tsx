import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AuthProvider, useAuth } from "../src/context/AuthContext";

// Même barre du haut pour tous les écrans ouverts par-dessus les onglets
const retour = { headerShown: true, title: "", headerBackTitle: "Retour" };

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

      <Stack.Protected guard={!!salarie}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="trips/[id]" options={retour} />
        <Stack.Screen name="trips/publish" options={retour} />
        <Stack.Screen name="trips/location" options={retour} />
        <Stack.Screen name="trips/confirmed/[id]" />


        
        <Stack.Screen name="trips/mine/[id]" options={retour} />
        <Stack.Screen name="trips/edit/[id]" options={retour} />
        <Stack.Screen name="trips/cancel/[id]" options={retour} />
        <Stack.Screen name="trips/validate/[id]" options={retour} />
        <Stack.Screen name="account/information" options={retour} />
        <Stack.Screen name="account/vehicles" options={retour} />
        <Stack.Screen name="account/add-vehicle" options={retour} />
        <Stack.Screen name="account/schedule" options={retour} />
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