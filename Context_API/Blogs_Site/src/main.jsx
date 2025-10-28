
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ToastContainer } from 'react-toastify'
import {AppContextProvider} from '../src/context/AppContext.jsx'
import { BrowserRouter } from 'react-router';

createRoot(document.getElementById("root")).render(
  <div>
    <BrowserRouter>
      <AppContextProvider>
        <App />
        <ToastContainer />
      </AppContextProvider>
    </BrowserRouter>
  </div>
);
