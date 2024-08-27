const API_URL = import.meta.env.VITE_API_URL;

export const getRewrittenContent = async (id: string) => {
  const response = await fetch(API_URL + `/rewritten-blogs/${id}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  return await response.json();
};
