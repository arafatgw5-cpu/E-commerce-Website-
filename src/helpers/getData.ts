const getData = async (endpoint: string) => {
  try {
    const res = await fetch(endpoint, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store", // 🔥 Next.js এ fresh data পেতে
    });

    if (!res.ok) {
      throw new Error("Failed to fetch data");
    }

    const data = await res.json();
    return data;

  } catch (error) {
    console.error("Error:", error);
    return null;
  }
};

export default getData;