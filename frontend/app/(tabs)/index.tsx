import { Text, View } from "react-native";
import { theme } from "../../src/theme";

export default function HomeScreen() {
  return (
    <View style={theme.layout.content}>
      <Text>Accueil</Text>
    </View>
  );
}