import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const leaderboardStyles = StyleSheet.create({
  list: {
    padding: theme.spacing.md,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },

  name: {
    fontSize: theme.typography.body,
    color: theme.colors.text,
  },

  points: {
    fontWeight: "bold",
    color: theme.colors.primary,
  },

  message: {
    textAlign: "center",
    marginTop: theme.spacing.xl,
    color: theme.colors.textSecondary,
  },
});