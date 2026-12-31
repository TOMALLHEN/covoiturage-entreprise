import { Text, View } from "react-native";
import { appHeaderStyles as styles } from "../styles/components/app-header.styles";

type Props = {
  title: string;
  subtitle: string;
};

export function AppHeader({ title, subtitle }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.brand}>
        <Text style={styles.logo}>CESI</Text>
        <View style={styles.bar} />
        <Text style={styles.name}>COVOITURAGE</Text>
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}