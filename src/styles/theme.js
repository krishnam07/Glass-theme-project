import { StyleSheet } from 'react-native';

export const colors = {
  bg: '#07111f',
  card: 'rgba(12, 24, 42, 0.5)',
  text: '#f8fbff',
  subtext: '#c9d9ea',
  primary: '#38bdf8',
  success: '#22c55e',
  warning: '#f97316',
  border: 'rgba(255,255,255,0.16)',
  muted: 'rgba(255,255,255,0.08)',
};

export const appStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 14,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 24,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.subtext,
    fontSize: 13,
    marginTop: 4,
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    color: colors.text,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 12,
    fontSize: 14,
  },
  button: {
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  iconTile: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconLabel: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '600',
  },
  glassOutline: {
    borderWidth: 1,
    borderColor: colors.border,
  },
  pill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: colors.muted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pillText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '600',
  },
});
