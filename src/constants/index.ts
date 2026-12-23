export const SECRET_TYPES = {
  SHORT: "Short",
  MEDIUM: "Medium",
  LONG: "Long",
} as const;

export type SecretType = keyof typeof SECRET_TYPES;

export const SECRET_LENGTH: Record<SecretType, number> = {
  SHORT: 16,
  MEDIUM: 32,
  LONG: 64,
};

// Page colour for each length.
export const SECRET_COLOR: Record<SecretType, string> = {
  SHORT: "#e1ee6f",
  MEDIUM: "#6fe3ee",
  LONG: "#cb9bec",
};

// Characters per line. Together with the type size, which is derived from it,
// this makes every length fill the same area, so the controls never move.
export const SECRET_COLUMNS: Record<SecretType, number> = {
  SHORT: 8,
  MEDIUM: 11,
  LONG: 16,
};
