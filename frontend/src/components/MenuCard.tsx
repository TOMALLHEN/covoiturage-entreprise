import { Pressable, Text, View } from "react-native";
import { menuCardStyles as styles } from "../styles/components/menu-card.styles";

type Props = {
  title: string;
  text: string;
  onPress?: () => void;
};

export function MenuCard({ title, text, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress} disabled={!onPress}>
      <View style={styles.infos}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.text}>{text}</Text>
      </View>
      {onPress ? <Text style={styles.arrow}>›</Text> : null}
    </Pressable>
  );
}