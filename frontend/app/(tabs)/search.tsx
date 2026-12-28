import { Text, View } from "react-native";
import { theme } from "../../src/theme";

export default function SearchScreen() {

  return (
    <View style={theme.layout.content}>
      <Text>Rechercher un trajet</Text>
    </View>
  );
}