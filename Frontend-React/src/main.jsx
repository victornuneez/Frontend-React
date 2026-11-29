import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const contain = document.getElementById('root');
const app = createRoot(contain);

app.render(
    <main className="page">
        <header className="site-header">
            <span className="brand-mark" aria-hidden="true">⚛</span>
            <div><h1>Mis enlaces</h1><p>Organizador de recursos · React</p></div>
        </header>
        <App />
    </main>
);