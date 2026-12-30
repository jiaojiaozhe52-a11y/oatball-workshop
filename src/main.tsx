import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

import {init} from './utils/storage'
init().then(()=>{createRoot(document.getElementById('root')!).render(<App />);});
