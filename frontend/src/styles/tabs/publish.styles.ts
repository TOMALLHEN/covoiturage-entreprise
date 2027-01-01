import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const publishStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
  },

  row: {
    flexDirection: "row",
    gap: theme.spacing.md,
  },

  half: {
    flex: 1,
  },

  large: {
    flex: 2,
  },

  link: {
    textAlign: "center",
    marginBottom: theme.spacing.md,
    color: theme.colors.text,
  },

  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },

  cardTitle: {
    fontSize: theme.typography.body,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  cardText: {
    marginTop: theme.spacing.xs,
    fontSize: theme.typography.small,
    color: theme.colors.textSecondary,
  },

  message: {
    marginTop: theme.spacing.md,
    textAlign: "center",
    color: theme.colors.text,
  },
});