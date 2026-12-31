import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Tabs } from "expo-router";
import type { ComponentProps } from "react";
import { View } from "react-native";
import { tabBarStyles as styles } from "../../src/styles/components/tab-bar.styles";
import { theme } from "../../src/theme";

type IconName = ComponentProps<typeof Ionicons>["name"];

// Icône d'un onglet, avec une pastille jaune quand il est actif
const icon = (name: IconName) =>
  function TabIcon({ focused }: { focused: boolean }) {
    return (
      <View style={[styles.pill, focused && styles.active]}>
        <Ionicons name={name} size={22} color={theme.colors.text} />
      </View>
    );
  };

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.colors.text,
        tabBarInactiveTintColor: theme.colors.textSecondary,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Accueil", headerShown: false, tabBarIcon: icon("home-outline") }}
      />
      <Tabs.Screen
        name="search"
        options={{ title: "Trajets", headerShown: false, tabBarIcon: icon("search-outline") }}
      /> 
      <Tabs.Screen
        name="my-trips"
        options={{ title: "Mes trajets", headerShown: false, tabBarIcon: icon("calendar-outline") }}
      />
      <Tabs.Screen
        name="leaderboard"
        options={{ title: "Classement", tabBarIcon: icon("trophy-outline") }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: "Profil", headerShown: false, tabBarIcon: icon("person-outline") }}
      />      
      {/* Accessible depuis l'accueil, sans onglet */}
      <Tabs.Screen 
        name="publish"
        options={{ title: "Proposer un trajet", href: null }} />
      </Tabs>
  );
}