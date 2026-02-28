import { StatusBar } from './components/features/StatusBar';
import { ContextWindow } from './components/features/ContextWindow';
import { InputForm } from './components/features/InputForm';

function App() {
  return (
    <div className="bg-gray-900 text-white min-h-screen p-4 flex flex-col">
      <header className="mb-4">
        <h1 className="text-3xl font-bold">Context Window Visualizer</h1>
      </header>
      <main className="flex-grow flex flex-col">
        <StatusBar />
        <div className="flex-grow mt-4">
          <ContextWindow />
        </div>
        <div className="mt-4">
          <InputForm />
        </div>
      </main>
    </div>
  );
}

export default App;
