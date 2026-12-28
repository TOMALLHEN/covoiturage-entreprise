import { Text, View } from "react-native";
import { theme } from "../../src/theme";

export default function MyTripsScreen() {
  return (
    <View style={theme.layout.content}>
      <Text>Mes trajets</Text>
    </View>
  );
}