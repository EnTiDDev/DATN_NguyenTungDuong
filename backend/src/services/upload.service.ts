export const uploadService = {
  buildAvatarUrl(seed: string) {
    return `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(seed)}`;
  }
};
