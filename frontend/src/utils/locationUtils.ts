import * as Location from "expo-location";

export async function geocode(address: string) {
  const { granted } = await Location.requestForegroundPermissionsAsync();
  if (!granted) {
    throw new Error("Autorisez la localisation pour publier un trajet.");
  }

  const [result] = await Location.geocodeAsync(address);
  if (!result) {
    throw new Error(`Adresse introuvable : ${address}`);
  }

  return result;
}

// Adresse postale de la position actuelle du téléphone
export async function getCurrentAddress() {
  const { granted } = await Location.requestForegroundPermissionsAsync();
  if (!granted) {
    throw new Error("Autorisez la localisation pour remplir l'adresse.");
  }

  const position = await Location.getCurrentPositionAsync({});
  const [place] = await Location.reverseGeocodeAsync(position.coords);
  if (!place) {
    throw new Error("Adresse introuvable pour cette position.");
  }

  const street = [place.streetNumber, place.street].filter(Boolean).join(" ");
  const city = [place.postalCode, place.city].filter(Boolean).join(" ");
  return [street, city].filter(Boolean).join(", ");
}