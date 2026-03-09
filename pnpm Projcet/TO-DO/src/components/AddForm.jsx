import { useState, useRef } from "react";

export default function AddForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const titleInputRef = useRef(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    try {
      await onCreate({ title: title.trim(), description: desc.trim() });
      setTitle("");
      setDesc("");
      setIsExpanded(false);
      titleInputRef.current?.focus();
    } finally {
      setLoading(false);
    }
  };

  const handleTitleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (title.trim()) {
        setIsExpanded(true);
      }
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 animate-slide-up">
      <form onSubmit={submit} className="space-y-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <input
              ref={titleInputRef}
              value={title}
              onChange={e => setTitle(e.target.value)}
              onKeyDown={handleTitleKeyDown}
              placeholder="What needs to be done?"
              className="input-modern w-full text-lg font-medium placeholder:text-slate-400"
              disabled={loading}
            />
            {title.trim() && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              </div>
            )}
          </div>
          <button
            type="submit"
            disabled={loading || !title.trim()}
            className={`btn-primary ${loading ? 'opacity-50 cursor-not-allowed' : ''} ${!title.trim() ? 'scale-95' : ''}`}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Adding...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Task
              </div>
            )}
          </button>
        </div>

        <div className={`overflow-hidden transition-all duration-300 ease-out ${isExpanded || desc.trim() ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
            <textarea
              value={desc}
              onChange={e => setDesc(e.target.value)}
              placeholder="Add a description (optional)"
              className="input-modern w-full resize-none placeholder:text-slate-400"
              rows={3}
              disabled={loading}
            />
          </div>
        </div>

        {(title.trim() || desc.trim()) && (
          <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-4">
              <span>Press Enter to add</span>
              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-blue-500 hover:text-blue-600 transition-colors"
              >
                {isExpanded ? 'Hide details' : 'Add details'}
              </button>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span>{title.length}/100</span>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
