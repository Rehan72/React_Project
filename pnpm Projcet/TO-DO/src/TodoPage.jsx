import { useEffect, useState, useTransition } from "react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import Topbar from "./components/ui/Topbar";
import AddForm from "./components/AddForm";
import TodoCard from "./components/TodoCard";
import EditModal from "./components/EditModal";
import {
  fetchTodosFromApi,
  loadLocal,
  saveLocal,
  createTodoApi,
  toggleTodoApi,
  deleteTodoApi,
  updateTodoApi,
} from "./lib/api";

export default function TodoPage() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  // load on mount & whenever filter changes
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchTodosFromApi(filter);
        if (!mounted) return;
        setTodos(data);
        saveLocal(data);
      } catch (err) {
        // fallback to local
        const local = loadLocal();
        setTodos(local);
      } finally {
        setLoading(false);
      }
    };
    load();
    return () => (mounted = false);
  }, [filter]);

  const visible = todos.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  function persistAndSet(next) {
    setTodos(next);
    saveLocal(next);
  }

  // add
  const handleCreate = async (payload) => {
    // optimistic
    const temp = { id: `tmp-${Date.now()}`, title: payload.title, description: payload.description, completed: false, createdAt: new Date().toISOString() };
    persistAndSet([temp, ...todos]);
    try {
      const created = await createTodoApi(payload);
      persistAndSet(prev => [created, ...prev.filter(t => t.id !== temp.id)]);
    } catch {
      // keep temp; saved to local already
    }
  };

  // toggle
  const handleToggle = async (id) => {
    persistAndSet(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    try {
      const res = await toggleTodoApi(id);
      persistAndSet(prev => prev.map(t => t.id === id ? { ...t, completed: res.completed, updatedAt: res.updatedAt } : t));
    } catch {
      // failure: leave optimistic state, it's stored locally
    }
  };

  // delete
  const handleDelete = async (id) => {
    persistAndSet(prev => prev.filter(t => t.id !== id));
    try {
      await deleteTodoApi(id);
    } catch {
      // can't delete server side; local change remains
    }
  };

  // update
  const handleUpdate = async (id, updates) => {
    persistAndSet(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
    try {
      const res = await updateTodoApi(id, updates);
      persistAndSet(prev => prev.map(t => t.id === id ? { ...t, ...res } : t));
    } catch {
      // local remains
    }
  };

  // reorder (drag & drop)
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = todos.findIndex(t => t.id === active.id);
    const newIndex = todos.findIndex(t => t.id === over.id);
    const next = arrayMove(todos, oldIndex, newIndex);
    persistAndSet(next);
  };

  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.length - activeCount;

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-3xl mx-auto">
        <Topbar theme={theme} setTheme={setTheme} />
        <div className="mt-6">
          <AddForm onCreate={handleCreate} />
        </div>

        <div className="flex items-center justify-between mt-4 gap-4">
          <div className="flex gap-2 bg-white/60 dark:bg-slate-700/40 p-1 rounded-full shadow-sm">
            {["all", "active", "completed"].map(f => (
              <button key={f} onClick={() => startTransition(() => setFilter(f))}
                className={`px-3 py-1 rounded-full text-sm font-medium ${filter===f ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white' : 'text-slate-600 dark:text-slate-200'}`}>
                {f[0].toUpperCase()+f.slice(1)}
              </button>
            ))}
          </div>

          <div className="text-sm text-slate-600 dark:text-slate-300">
            <span>{activeCount} active</span> · <span>{completedCount} done</span>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {loading ? (
            <div className="py-8 text-center text-slate-500">Loading...</div>
          ) : visible.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <div className="text-4xl mb-2">📝</div>
              <div className="text-lg">No tasks</div>
            </div>
          ) : (
            <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={todos.map(t => t.id)} strategy={verticalListSortingStrategy}>
                {todos.filter(t => {
                  if (filter === "active") return !t.completed;
                  if (filter === "completed") return t.completed;
                  return true;
                }).map(t => (
                  <TodoCard
                    key={t.id}
                    todo={t}
                    onToggle={() => handleToggle(t.id)}
                    onDelete={() => handleDelete(t.id)}
                    onEdit={() => setEditing(t)}
                  />
                ))}
              </SortableContext>
            </DndContext>
          )}
        </div>

        {completedCount > 0 && (
          <div className="mt-6 text-center">
            <button onClick={() => persistAndSet(todos.filter(t => !t.completed))}
              className="px-6 py-2 rounded-xl bg-red-500 text-white">Clear Completed ({completedCount})</button>
          </div>
        )}

        <EditModal open={!!editing} todo={editing} onClose={() => setEditing(null)} onSave={handleUpdate} />
      </div>
    </div>
  );
}
