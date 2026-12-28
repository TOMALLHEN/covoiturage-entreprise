import { Text, View } from "react-native";
import { theme } from "../src/theme";

export default function NotFoundScreen() {
  return (
    <View style={theme.layout.content}>
      <Text>Page non trouvée</Text>
    </View>
  );
}