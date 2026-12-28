import { Text, View } from "react-native";
import { theme } from "../../src/theme";

export default function ProfileScreen() {
  return (
    <View style={theme.layout.content}>
      <Text>Mon Profil</Text>
    </View>
  );
}