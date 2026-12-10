// Create temporary storage for refresh tokens
const refreshTokens = new Map();

// Store a new refresh token
export const saveRefreshToken = (tokenHash, userId, expiresAt) => {
  // Store token details using the token hash as a key
  refreshTokens.set(tokenHash, {
    userId,
    expiresAt,
  });
};

// Find a refresh token by its hash
export const findRefreshToken = (tokenHash) => {
  // Return the stored token details
  return refreshTokens.get(tokenHash);
};

// Delete a refresh token
export const deleteRefreshToken = (tokenHash) => {
  // Remove the token from storage
  return refreshTokens.delete(tokenHash);
};
