import { Redirect } from "expo-router";
import { useAuth } from "../src/context/AuthContext";

export default function Index() {
  const { salarie } = useAuth();

  return <Redirect href={salarie ? "/(tabs)" : "/auth/login"} />;
}
