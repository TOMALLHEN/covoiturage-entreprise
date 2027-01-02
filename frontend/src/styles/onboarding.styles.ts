import { StyleSheet } from "react-native";
import { theme } from "../theme";

export const onboardingStyles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: theme.spacing.lg,
    paddingTop: 64,
  },

  hero: {
    marginBottom: theme.spacing.lg,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.xl,
    backgroundColor: theme.colors.accent,
  },

  heroTitle: {
    fontSize: 38,
    fontWeight: "900",
    color: theme.colors.text,
  },

  heroPlace: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
    marginTop: theme.spacing.xl,
  },

  heroPlaceText: {
    fontWeight: "bold",
    color: theme.colors.text,
  },

  circle: {
    width: 120,
    height: 120,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: theme.spacing.xl,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.accent,
  },

  heading: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    fontSize: theme.typography.title,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  success: {
    color: theme.colors.success,
  },

  text: {
    marginBottom: theme.spacing.xl,
    fontSize: theme.typography.body,
    color: theme.colors.textSecondary,
  },
});