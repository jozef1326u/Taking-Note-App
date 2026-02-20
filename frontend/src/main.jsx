import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import NoteHome from './pages/NoteHome.jsx'
import NoteEdit from './pages/NoteEdit.jsx'
import NoteView from './pages/NoteView.jsx'
import NoteDelete from './pages/NoteDelete.jsx'
import HeadNav from './components/HeadNav.jsx'
import NoteCreate from './pages/NoteCreate.jsx'
import { Toaster } from 'react-hot-toast'


createRoot(document.getElementById('root')).render(
  <StrictMode>

    <BrowserRouter>
      {/* <h1 className="text-3xl font-bold underline">
      Hello world!
    </h1> */}

      {/* <App /> */}
      <HeadNav />

      {/* here we include toast  */}
      <Toaster />

      <Routes>
        <Route path='/' element={<NoteHome />} />
        <Route path='/edit/:id' element={<NoteEdit />} />
        <Route path='/view/:id' element={<NoteView />} />
        <Route path='/delete/:id' element={<NoteDelete />} />
        <Route path='/create' element={<NoteCreate />} />

      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
