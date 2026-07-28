import { useState } from 'react';
import { Terminal, Code2, Play, Copy, RefreshCw, Feather } from 'lucide-react';
import './App.css';

function App() {
  const [inputCode, setInputCode] = useState('// Enter string to parse here\n"aaaab"');
  const [parserCode, setParserCode] = useState(`local p
p = parser.lazy(function()
  return parser.literal("a"):or_else(p)
end)

return p:parse(input)`);
  
  const [output, setOutput] = useState('Click "Run Parse" to see results here...\n(Note: WASM execution is not yet integrated)');
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = () => {
    setIsRunning(true);
    // Simulate compilation/parsing delay
    setTimeout(() => {
      setOutput('WASM execution is not yet integrated.\n\nSimulated output for "aaaab":\nResult: "aaaa"\nRemaining: "b"');
      setIsRunning(false);
    }, 800);
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-title">
          <Feather className="logo-icon" size={28} />
          <h1>Hermes Playground</h1>
        </div>
        <button className="btn-primary" onClick={handleRun} disabled={isRunning}>
          {isRunning ? <RefreshCw size={18} className="spin" /> : <Play size={18} />}
          {isRunning ? 'Running...' : 'Run Parse'}
        </button>
      </header>

      <main className="playground-grid">
        <div className="panel-col" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div className="panel" style={{ flex: 1 }}>
            <div className="panel-header">
              <span className="panel-title">
                <Code2 size={16} />
                Parser Logic (Lua)
              </span>
              <button className="btn-icon" title="Copy to clipboard">
                <Copy size={16} />
              </button>
            </div>
            <textarea 
              className="editor-area" 
              value={parserCode}
              onChange={(e) => setParserCode(e.target.value)}
              spellCheck={false}
            />
          </div>

          <div className="panel" style={{ flex: 1 }}>
            <div className="panel-header">
              <span className="panel-title">
                <Terminal size={16} />
                Input String
              </span>
            </div>
            <textarea 
              className="editor-area" 
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              spellCheck={false}
              style={{ minHeight: '150px' }}
            />
          </div>
          
        </div>

        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">
              <Terminal size={16} />
              Output
            </span>
            <button className="btn-icon" title="Clear output" onClick={() => setOutput('')}>
              <RefreshCw size={16} />
            </button>
          </div>
          <div className="result-area">
            <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>
              {output}
            </pre>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
