import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const loginStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
    paddingTop: 64,
  },

  label: {
    fontSize: theme.typography.small,
    fontWeight: "600",
    marginBottom: theme.spacing.sm,
    color: theme.colors.textSecondary,
  },

  input: {
    height: 54,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
  },

  button: {
    height: 54,
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radius.md,
    justifyContent: "center",
    alignItems: "center",
    marginTop: theme.spacing.sm,
  },

  secondaryButton: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },

  buttonText: {
    color: theme.colors.text,
    fontSize: theme.typography.body,
    fontWeight: "bold",
  },

  error: {
    color: theme.colors.error,
    marginBottom: theme.spacing.sm,
  },
});
