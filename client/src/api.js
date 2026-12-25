async function request(path = "", options = {}) {
  let response;
  try {
    response = await fetch(`/api/decisions${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error("Cannot reach the server");
  }

  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    const message = data?.details?.[0]?.message ?? data?.error;
    throw new Error(message ?? "Cannot reach the server. Is it running?");
  }
  return data;
}

export const listDecisions = () => request();

export const createDecision = (decision) =>
  request("", { method: "POST", body: JSON.stringify(decision) });

export const previewDecision = (decision) =>
  request("/preview", { method: "POST", body: JSON.stringify(decision) });

export const deleteDecision = (id) => request(`/${id}`, { method: "DELETE" });
