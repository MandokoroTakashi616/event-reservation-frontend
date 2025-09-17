const API_BASE = "http://localhost:8080";

export async function apiGet<T>(url: string): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error(`GET ${url} failed`);
  return res.json();
}

export async function apiPost<T>(url: string, body: any): Promise<T> {
    const res = await fetch(`${API_BASE}${url}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(body),
    });
  
    if (!res.ok) {
      throw new Error(`POST ${url} failed: ${res.statusText}`);
    }
  
    return res.json();
  }
  
export async function apiDelete(url: string): Promise<void> {
  const res = await fetch(`${API_BASE}${url}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error(`DELETE ${url} failed: ${res.statusText}`);
  }
}

export async function apiPut<T>(url: string, body: any): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`PUT ${url} failed: ${res.statusText}`);
  }
  return res.json();
}