import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/tailwind.css';

const dom = document.getElementById('root')!;
const root = createRoot(dom);
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
