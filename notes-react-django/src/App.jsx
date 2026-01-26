
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import MainLayout from './layouts/MainLayout.jsx'
import AddNotePage from './pages/AddNotePage.jsx'
import NoteDetailPage from './pages/NoteDetailPage.jsx'
import EditNotePage from './pages/EditNotePage.jsx'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from "react-toastify";
function App() {

  const [notes, setNotes] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [filterNote, setFilterNote] = useState('');
  const [searchNote, setSearchNote] = useState('');

  const selectFilter = (value)=>{
    setFilterNote(value);
    };

  const handleSearch= (value)=>{
    setSearchNote(value);
  };

  
  const filteredNotes = filterNote === 'BUSINESS' 
  ? notes.filter((note) => note.category == "BUSINESS")
      : filterNote === "PERSONAL"
      ? notes.filter((note) => note.category == "PERSONAL")
      : filterNote === "IMPORTANT"
      ? notes.filter((note) => note.category == "IMPORTANT")
      : notes;

  useEffect(()=>{
    if(searchNote.length < 3) return;
    axios.get(`http://127.0.0.1:8000/notes-search/?search=${searchNote}`)
    .then(res=>{
      setNotes(res.data)
    })
    .catch(err=> console.log(err.message))
  },[searchNote])

  useEffect(()=>{
    setIsLoading(true)
    axios.get('http://127.0.0.1:8000/notes/')
    .then( res=>{
      
      setNotes(res.data)
      setIsLoading(false)
      
    })
    .catch(err=>{
      console.log(err.message)
    })
  },[])

  const addNote = (data)=>{
    axios.post('http://127.0.0.1:8000/notes/', data)
    .then((res) =>{
      setNotes([...notes, data]);
      toast.success('Se ha agregado una nueva nota.')
      console.log(res.data)
    })
    .catch((err)=>{
      console.log(err.message)
    })
  }

  const updateNote = (data,slug)=>{
    axios.put(`http://127.0.0.1:8000/notes-detail/${slug}/`, data)
    .then(res =>{
      console.log(res.data)
      toast.success('Note actualizada perfectamente');
    }).catch(err=>{
      console.log(err.message)
    })
  };

  const deleteNote = (slug)=>{
    axios.delete(`http://127.0.0.1:8000/notes-detail/${slug}/`)
    .catch(err=>{
      console.log(err.message)
    })
  }
  
  const router = createBrowserRouter(createRoutesFromElements(
    <Route path='/' element={<MainLayout searchNote={searchNote} handleSearch={handleSearch}/>}>
      <Route index element={<HomePage filterNote={filterNote} data={filteredNotes} loading={isLoading} selectFilter={selectFilter}/>}/>
      <Route path='/add-notes' element={<AddNotePage addNote={addNote}/>}/>
      <Route path='/edit-notes/:slug' element={<EditNotePage updateNote={updateNote}/>}/>
      <Route path='/notes/:slug' element={<NoteDetailPage deleteNote={deleteNote}/>}/>
    </Route>
  ))

  return (
    <>
    
    <RouterProvider router={router}/>
    </>
    
  )
}

export default App
