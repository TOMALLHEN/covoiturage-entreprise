import { Text, View } from "react-native";
import { theme } from "../../src/theme";

export default function PublishScreen() {
  return (
    <View style={theme.layout.content}>
      <Text>Publier un trajet</Text>
    </View>
  );
}