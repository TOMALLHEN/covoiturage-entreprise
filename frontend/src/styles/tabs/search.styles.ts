import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const searchStyles = StyleSheet.create({
  list: {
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

  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
  },

  count: {
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    fontSize: theme.typography.subtitle,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  message: {
    textAlign: "center",
    marginTop: theme.spacing.xl,
    color: theme.colors.textSecondary,
  },
});