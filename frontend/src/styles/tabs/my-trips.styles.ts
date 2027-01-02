import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const myTripsStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
    paddingTop: 64,
  },

  chips: {
    flexDirection: "row",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },

  info: {
    marginBottom: theme.spacing.md,
    color: theme.colors.textSecondary,
  },

  cancel: {
    marginBottom: theme.spacing.lg,
    color: theme.colors.error,
  },
});