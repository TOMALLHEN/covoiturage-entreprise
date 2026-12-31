import { Pressable, Text, View } from "react-native";
import { tripCardStyles as styles } from "../styles/components/trip-card.styles";
import type { Trajet } from "../types/trip.types";
import { durationMinutes, formatDay, formatTime } from "../utils/dateUtils";

type Props = {
  trajet: Trajet;
  onPress: () => void;
};

export function TripCard({ trajet, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.top}>
        <Text style={styles.time}>{formatTime(trajet.departPrevuLe)}</Text>
        <Text style={styles.seats}>{trajet.placesProposees} place(s) proposée(s)</Text>
      </View>

      <Text style={styles.route}>
        {trajet.adresseDepart} → {trajet.adresseArrivee}
      </Text>
      <Text style={styles.info}>
        {durationMinutes(trajet.departPrevuLe, trajet.arriveePrevueLe)} min estimées · Départ{" "}
        {formatDay(trajet.departPrevuLe)}
      </Text>
    </Pressable>
  );
}