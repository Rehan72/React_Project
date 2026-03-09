import { useEffect, useState } from "react";

export default function EditModal({ open, todo, onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    if (todo) {
      setTitle(todo.title || "");
      setDesc(todo.description || "");
    }
  }, [todo]);

  if (!open || !todo) return null;

  const save = () => {
    onSave(todo.id, { title: title.trim(), description: desc.trim() });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white dark:bg-slate-800 w-full max-w-md p-5 rounded-2xl shadow">
        <h3 className="font-semibold text-lg mb-2">Edit Task</h3>
        <input value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2 rounded-md border mb-3" />
        <textarea value={desc} onChange={e => setDesc(e.target.value)} rows={4} className="w-full p-2 rounded-md border mb-4" />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded-md">Cancel</button>
          <button onClick={save} className="px-4 py-2 rounded-md bg-indigo-600 text-white">Save</button>
        </div>
      </div>
    </div>
  );
}
