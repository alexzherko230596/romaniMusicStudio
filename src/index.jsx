import React from 'react';
import { flushSync } from 'react-dom';
import ReactDOM from 'react-dom/client';
import './index.scss';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
const render = () => root.render(<React.StrictMode><App /></React.StrictMode>);
if (window.__PRERENDER__) flushSync(render);
else render();
