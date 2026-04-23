import TodoList from '@/components/TodoList';

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-xl px-4 py-12 sm:py-20">
      {/* Header */}
      <div className="mb-10 text-center">
        <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-2xl text-white shadow-lg">
          ✓
        </div>
        <h1 className="mb-1 text-3xl font-bold tracking-tight text-gray-900">
          Todo App
        </h1>
        <p className="text-sm text-gray-500">
          Organize your tasks, boost your productivity
        </p>
      </div>

      {/* Todo List */}
      <TodoList />

      {/* Footer hint */}
      <p className="mt-10 text-center text-xs text-gray-400">
        Double-click a task to edit &middot; Data saved in your browser
      </p>
    </main>
  );
}
