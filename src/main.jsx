import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App.jsx';
import './index.css';

// The one-file preview has no server, so it keeps the route in memory.
const Router = import.meta.env.VITE_SINGLE ? MemoryRouter : BrowserRouter;
createRoot(document.getElementById('root')).render(
  <Router basename={import.meta.env.BASE_URL}>
    <MotionConfig reducedMotion="user"><App /></MotionConfig>
  </Router>
);
