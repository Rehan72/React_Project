export default function Topbar({ theme, setTheme }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">✨ TodoFlow</h1>
        <p className="text-sm text-slate-500 dark:text-slate-300">Focus on what matters.</p>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={() => setTheme(t => t === "light" ? "dark" : "light")}
          className="px-3 py-1 rounded-lg bg-white/60 dark:bg-slate-700/40 shadow">
          {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
    </div>
  );
}
