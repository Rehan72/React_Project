const API_BASE = "https://api.freeapi.app/api/v1/todos/";
const LOCAL_KEY = "todoflow_cache_v1";

async function safeFetch(url, opts = {}) {
  try {
    const res = await fetch(url, opts);
    if (!res.ok) throw new Error("Bad response");
    return await res.json();
  } catch (err) {
    // bubble up; callers will fallback to localStorage
    throw err;
  }
}

export async function fetchTodosFromApi(filter = "all") {
  const params = new URLSearchParams();
  if (filter === "active") params.append("complete", "false");
  if (filter === "completed") params.append("complete", "true");
  const url = params.toString() ? `${API_BASE}?${params.toString()}` : API_BASE;
  const json = await safeFetch(url);
  return (json.data || []).map(t => ({
    id: t._id,
    title: t.title,
    description: t.description,
    completed: !!t.isComplete,
    createdAt: t.createdAt,
    updatedAt: t.updatedAt,
  }));
}

export async function createTodoApi(payload) {
  const json = await safeFetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json", accept: "application/json" },
    body: JSON.stringify(payload),
  });
  const t = json.data;
  return {
    id: t?._id || String(Date.now()),
    title: t?.title || payload.title,
    description: t?.description || payload.description,
    completed: !!t?.isComplete,
    createdAt: t?.createdAt || new Date().toISOString(),
  };
}

export async function toggleTodoApi(id) {
  const json = await safeFetch(`${API_BASE}toggle/status/${id}`, {
    method: "PATCH",
    headers: { accept: "application/json" },
  });
  const t = json.data;
  return { id: t?._id || id, completed: !!t?.isComplete, updatedAt: t?.updatedAt };
}

export async function updateTodoApi(id, updates) {
  const json = await safeFetch(`${API_BASE}${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", accept: "application/json" },
    body: JSON.stringify(updates),
  });
  const t = json.data;
  return {
    id: t?._id || id,
    title: t?.title || updates.title,
    description: t?.description || updates.description,
    updatedAt: t?.updatedAt,
  };
}

export async function deleteTodoApi(id) {
  await safeFetch(`${API_BASE}${id}`, { method: "DELETE", headers: { accept: "application/json" } });
  return true;
}

/* Local storage helpers */
export function saveLocal(todos) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify({ todos, updatedAt: new Date().toISOString() }));
}

export function loadLocal() {
  try {
    const v = localStorage.getItem(LOCAL_KEY);
    if (!v) return [];
    const parsed = JSON.parse(v);
    return parsed.todos || [];
  } catch {
    return [];
  }
}
