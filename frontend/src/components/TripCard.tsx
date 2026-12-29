import { Pressable, Text } from "react-native";
import { tripCardStyles as styles } from "../styles/components/trip-card.styles";
import type { Trajet } from "../types/trip.types";
import { formatDateTime } from "../utils/dateUtils";

type Props = {
  trajet: Trajet;
  onPress: () => void;
};

export function TripCard({ trajet, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.date}>{formatDateTime(trajet.departPrevuLe)}</Text>
      <Text style={styles.address}>Départ : {trajet.adresseDepart}</Text>
      <Text style={styles.address}>Arrivée : {trajet.adresseArrivee}</Text>
      <Text style={styles.seats}>Places proposées : {trajet.placesProposees}</Text>
    </Pressable>
  );
}