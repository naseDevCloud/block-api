import { useNavigate, useParams } from 'react-router-dom'
import './addnotepage.css'
import { useEffect, useState } from 'react'
import axios from 'axios'
const EditNotePage=({updateNote})=> {

  const [title,setTitle]=useState(''), 
        [content,setContent]=useState(''), 
        [category,setCategory]=useState('');

  const {slug} = useParams()
  const navigate = useNavigate()
  useEffect(()=>{
    axios.get(`http://127.0.0.1:8000/notes-detail/${slug}/`)
    .then(res=>{
      console.log(res.data)
      setTitle(res.data.title);
      setContent(res.data.content);
      setCategory(res.data.category);

    }).catch(err=>{
      console.log(err.message)
    })
  },[slug])

  const updateNoteObject = {
    title: title,
    content : content,
    category : category
  }
  
  const handleSubmit=(e)=>{
    e.preventDefault();

    if(!title && !content && !category){
        return}
      

    updateNote(updateNoteObject,slug);
    navigate(`/notes/${slug}`)
    window.location.reload(false);
    
  };

  return (
    <form onSubmit={handleSubmit}>
      <h5>Edit Note</h5>
      <div className="mb-3">
        <label htmlFor="exampleFormControlInput1" className="form-label">
          Title
        </label>
        <input
          type="text"
          className="form-control"
          id="exampleFormControlInput1"
          placeholder="Enter new note's title"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="exampleFormControlTextarea1" className="form-label">
          Content
        </label>
        <textarea
          className="form-control"
          id="exampleFormControlTextarea1"
          rows={4}
          placeholder="Enter note's content"
          value={content}
          onChange={(e)=>setContent(e.target.value)}
        ></textarea>
      </div>

      <div className="mb-3">
      <label htmlFor="exampleFormControlTextarea1" className="form-label">
          Note's category
        </label>
      <select className="form-select" aria-label="Default select example" style={{height: "40px"}} value={category} onChange={(e)=>setCategory(e.target.value)}>
          <option value=''>Pick a category</option>
          <option value="BUSINESS">Business</option>
          <option value="PERSONAL">Personal</option>
          <option value="IMPORTANT">Important</option>
        </select>
      </div>

        


      <button className="btn btn-primary d-flex justify-content-center" style={{width:"100%"}}>Update Note</button>
    </form> 
  )
}

export default EditNotePage