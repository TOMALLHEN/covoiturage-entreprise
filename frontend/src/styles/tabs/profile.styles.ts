import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const profileStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
    paddingTop: 64,
  },

  row: {
    flexDirection: "row",
    gap: theme.spacing.md,
  },

  half: {
    flex: 1,
  },

  link: {
    textAlign: "center",
    marginBottom: theme.spacing.md,
    color: theme.colors.text,
  },

  email: {
    marginBottom: theme.spacing.md,
    color: theme.colors.textSecondary,
  },

  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },

  title: {
    fontSize: theme.typography.body,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  text: {
    marginTop: theme.spacing.xs,
    fontSize: theme.typography.small,
    color: theme.colors.textSecondary,
  },

  note: {
    marginTop: theme.spacing.lg,
    fontSize: theme.typography.small,
    color: theme.colors.textSecondary,
  },
});