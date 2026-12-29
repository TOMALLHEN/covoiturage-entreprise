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