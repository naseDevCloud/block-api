import { useEffect, useState } from 'react'
import "./notepage.css"
import { BiSolidTrashAlt } from "react-icons/bi";
import { FiEdit } from "react-icons/fi";
import Modal from '../components/Modal.jsx';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios'
import { FormatDate } from '../components/FormatDate';
const NoteDetailPage=({deleteNote})=> {

  const [isOpen,setIsOpen] = useState(); 

  const [noteDetail, setNoteDetail]= useState({})

  const {slug} =useParams()
  

  useEffect(()=>{
    axios.get(`http://127.0.0.1:8000/notes-detail/${slug}`)
    .then(res=>{
      setNoteDetail(res.data)
      console.log(res.data)
      
    })
    .catch(err =>{
      console.log(err.message)
    })
  },[slug])



  return (
    <>
    <div className="note-container">
    <h3 className="title">{noteDetail.title}</h3>
    <span className="d-flex justify-content-center">
    <p className="note-date font-12 text-muted me-5"> created: {FormatDate(noteDetail.created)}</p>
    <p className="note-date font-12 text-muted me-5">last updated: {FormatDate(noteDetail.updated)}</p>
    </span>
    <span className="button-group">
        <Link to={`/edit-notes/${slug}`}>
            <button className="btn btn-primary"><FiEdit /><span>Edit</span></button>
        </Link> 
        <button onClick={()=>setIsOpen(!isOpen)} className="btn btn-danger"><BiSolidTrashAlt /><span>Delete</span></button>
    </span>
    <p className="description">
      {noteDetail.content}
    </p>
    {isOpen && <Modal handleSubmit={()=>setIsOpen(!isOpen)} deleteNote={()=>deleteNote(slug)}/>}

  </div>
  
  </>
  )
}

export default NoteDetailPage