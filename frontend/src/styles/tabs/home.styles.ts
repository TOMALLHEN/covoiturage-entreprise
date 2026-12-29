import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const homeStyles = StyleSheet.create({
  list: {
    padding: theme.spacing.md,
  },

  message: {
    textAlign: "center",
    marginTop: theme.spacing.xl,
    color: theme.colors.textSecondary,
  },
});