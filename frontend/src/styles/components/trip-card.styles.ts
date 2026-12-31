import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const tripCardStyles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },

  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },

  time: {
    fontSize: 24,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  seats: {
    fontSize: theme.typography.small,
    color: theme.colors.text,
  },

  route: {
    fontSize: theme.typography.body,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  info: {
    marginTop: theme.spacing.xs,
    fontSize: theme.typography.small,
    color: theme.colors.textSecondary,
  },
});