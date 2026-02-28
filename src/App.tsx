import React from 'react';
import './App.css';
import { ContextMonitor } from './features/context-monitor/components/ContextMonitor';
import useApplicationStore from './state/useApplicationStore';

function App() {
  const { addContextItem } = useApplicationStore();

  const addTestMessage = () => {
    addContextItem({
      type: 'message',
      content: 'This is a test message.',
      source: 'test-message-button',
      compressible: true,
    });
  };

  const addTestSystemPrompt = () => {
    addContextItem({
      type: 'system',
      content: 'This is a test system prompt.',
      source: 'test-system-prompt-button',
      compressible: false,
    });
  };

  const addTestFile = () => {
    addContextItem({
      type: 'file',
      content: 'This is a test file content.'.repeat(100),
      source: 'test-file-button',
      compressible: true,
    });
  };

  return (
    <div className="App bg-gray-900 text-white min-h-screen">
      <header className="App-header p-4 bg-gray-800 border-b border-gray-700">
        <h1 className="text-2xl font-bold">Context Window Visualizer</h1>
      </header>
      <main className="p-4">
        <div className="flex space-x-4 mb-4">
          <button
            onClick={addTestMessage}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Add Test Message
          </button>
          <button
            onClick={addTestSystemPrompt}
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
          >
            Add Test System Prompt
          </button>
          <button
            onClick={addTestFile}
            className="bg-purple-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded"
          >
            Add Test File
          </button>
        </div>
        <ContextMonitor />
      </main>
    </div>
  );
}

export default App;
