import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const profileStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
  },

  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },

  title: {
    fontSize: theme.typography.subtitle,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  text: {
    fontSize: theme.typography.body,
    color: theme.colors.textSecondary,
  },

  section: {
    marginTop: theme.spacing.md,
    fontSize: theme.typography.small,
    color: theme.colors.textSecondary,
  },

  mine: {
    fontSize: theme.typography.subtitle,
    fontWeight: "bold",
    color: theme.colors.primary,
  },
});