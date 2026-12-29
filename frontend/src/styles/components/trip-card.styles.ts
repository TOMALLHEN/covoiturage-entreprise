import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const tripCardStyles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },

  date: {
    fontSize: theme.typography.small,
    fontWeight: "bold",
    color: theme.colors.primary,
    marginBottom: theme.spacing.sm,
  },

  address: {
    fontSize: theme.typography.body,
    color: theme.colors.text,
  },

  seats: {
    marginTop: theme.spacing.sm,
    fontSize: theme.typography.small,
    color: theme.colors.textSecondary,
  },
});