import { Stack } from "expo-router";

// L'accueil est le premier écran affiché quand on n'est pas connecté
export const unstable_settings = { initialRouteName: "welcome" };

// Barre du haut avec le bouton Retour
const retour = { headerShown: true, title: "", headerBackTitle: "Retour" };

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="welcome" />
      <Stack.Screen name="login" options={retour} />
      <Stack.Screen name="register" options={retour} />
    </Stack>
  );
}