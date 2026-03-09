import { Suspense } from "react";
import TodoPage from "./TodoPage";

export default function App() {
  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
      <TodoPage />
    </Suspense>
  );
}
