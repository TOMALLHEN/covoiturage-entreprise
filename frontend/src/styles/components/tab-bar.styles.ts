import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const tabBarStyles = StyleSheet.create({
  pill: {
    width: 44,
    height: 28,
    borderRadius: theme.radius.full,
    justifyContent: "center",
    alignItems: "center",
  },

  active: {
    backgroundColor: theme.colors.accent,
  },
});