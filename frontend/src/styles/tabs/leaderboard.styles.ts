import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const leaderboardStyles = StyleSheet.create({
  list: {
    padding: theme.spacing.lg,
    paddingTop: 64,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },

  first: {
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radius.xl,
    paddingVertical: theme.spacing.xxl,
  },

  infos: {
    flex: 1,
  },

  rank: {
    fontSize: theme.typography.subtitle,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  name: {
    fontSize: theme.typography.body,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  points: {
    marginTop: theme.spacing.xs,
    fontSize: theme.typography.small,
    color: theme.colors.textSecondary,
  },

  firstRank: {
    fontSize: 48,
    fontWeight: "900",
    color: theme.colors.text,
  },

  firstName: {
    fontSize: theme.typography.title,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  firstPoints: {
    marginTop: theme.spacing.xs,
    fontSize: theme.typography.small,
    color: theme.colors.text,
  },

  message: {
    textAlign: "center",
    marginTop: theme.spacing.xl,
    color: theme.colors.textSecondary,
  },
});