export const GetFullImageUrl = (url?: string, dummyUser?: string): string => {
  if (!url || typeof url !== "string") return dummyUser || "";

  const cleanUrl = url;

  if (cleanUrl === "") return dummyUser || "";

  if (/^https?:\/\//i.test(cleanUrl)) {
    return cleanUrl;
  }

  const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL || "";

  if (!BASE_URL) return dummyUser || "";

  return `${BASE_URL.replace(/\/$/, "")}/${cleanUrl.replace(/^\//, "")}`;
};
