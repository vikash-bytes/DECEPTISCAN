import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';

const example = 'Act now! Only 2 left. Your plan renews automatically.';
function App() {
  const [text,setText] = useState('');
  const [extra,setExtra] = useState(false);
  const [decline,setDecline] = useState(false);
  const [result,setResult] = useState(null);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError(''); setResult(null);
    try {
      const response = await fetch('/api/analyze', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({text,preselected:extra,hardToDecline:decline})
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setResult(data.findings);
    } catch (failure) {
      setError(failure.message || 'Unable to analyze this page.');
    } finally { setBusy(false); }
  }
  return <main>
    <header><p className="eyebrow">SHOPPING PAGE REVIEW</p><h1>DeceptiScan</h1><p>Check checkout wording and design choices before you decide.</p></header>
    <form onSubmit={submit}>
      <div className="row"><label htmlFor="copy">Shopping page text</label><button type="button" className="quiet" onClick={()=>setText(example)}>Try an example</button></div>
      <textarea id="copy" value={text} maxLength={10000} onChange={e=>setText(e.target.value)} placeholder="Paste text from a product page or checkout..." />
      <fieldset><legend>What did you notice?</legend>
        <label><input type="checkbox" checked={extra} onChange={e=>setExtra(e.target.checked)}/> An optional charge was already selected</label>
        <label><input type="checkbox" checked={decline} onChange={e=>setDecline(e.target.checked)}/> The option to decline was difficult to find</label>
      </fieldset>
      <button disabled={busy || (!text.trim() && !extra && !decline)}>{busy ? 'Checking...' : 'Check for signals'}</button>
    </form>
    <section aria-live="polite">
      {error && <p role="alert">{error}</p>}
      {result && <><h2>{result.length ? 'Signals worth reviewing' : 'No matching signals found'}</h2>
      {result.map(item=><article key={item.name}><h3>{item.name}</h3><p>{item.evidence}</p><p>{item.tip}</p></article>)}</>}
    </section>
    <footer>These checks use text rules and your observations. Review the actual terms before paying.</footer>
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
