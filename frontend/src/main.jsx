
import { createRoot } from 'react-dom/client'
import axios from 'axios'
import App from './App.jsx'

axios.defaults.baseURL = import.meta.env.VITE_API_URL
axios.defaults.withCredentials = true

createRoot(document.getElementById('root')).render(
  <App />
)


