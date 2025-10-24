
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ToastContainer } from 'react-toastify'
import {AppContextProvider} from '../src/context/AppContext.jsx'

createRoot(document.getElementById("root")).render(
  <div>
    <AppContextProvider>
      <App />
      <ToastContainer />
    </AppContextProvider>
  </div>
);
