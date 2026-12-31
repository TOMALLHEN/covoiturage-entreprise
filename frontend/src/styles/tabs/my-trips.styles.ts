import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const myTripsStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
    paddingTop: 64,
  },

  section: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.md,
    fontSize: theme.typography.subtitle,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  info: {
    marginBottom: theme.spacing.md,
    color: theme.colors.textSecondary,
  },

  cancel: {
    marginBottom: theme.spacing.lg,
    color: theme.colors.error,
  },

  done: {
    marginBottom: theme.spacing.lg,
    color: theme.colors.success,
  },

  message: {
    color: theme.colors.textSecondary,
  },
});