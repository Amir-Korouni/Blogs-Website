const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const getMediaAccessUrl = (mediaId: number): string => {
  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
  }

  return `${API_URL.replace(/\/$/, "")}/media/${mediaId}/access`;
};
