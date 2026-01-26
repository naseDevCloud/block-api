import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import './addnotepage.css'
const AddNotePage = ({addNote}) => {

  const [title,setTitle]= useState('')
  const [content,setContent]=useState('')
  const [category,setCategory] = useState('')

  const navigate = useNavigate()


  const newNotes = {
    title: title,
    content: content,
    category: category
  };

  const muestraText=(e)=>{
      e.preventDefault()

      if(!title && !content && !category){
        return}
      
      addNote(newNotes)
      navigate("/")
      console.log(newNotes);
  }
  return (
    <form onSubmit={muestraText}>
      <h5>Add New Note</h5>
      <div className="mb-3">
        <label htmlFor="exampleFormControlInput1" className="form-label">
          Title
        </label>
        <input
          type="text"
          className="form-control"
          id="exampleFormControlInput1"
          placeholder="Enter note's title"
          value={title}
          onChange={(e)=> setTitle(e.target.value)}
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
          onChange={(e)=> setContent(e.target.value)}
        ></textarea>
      </div>

      <div className="mb-3">
      <label htmlFor="exampleFormControlTextarea1" className="form-label">
          Note's category
        </label>
        <select className="form-select" aria-label="Default select example" style={{height: "40px"}} value={category} onChange={(e)=> setCategory(e.target.value)}>
          <option value=''>Pick a category</option>
          <option value="BUSINESS">Business</option>
          <option value="PERSONAL">Personal</option>
          <option value="IMPORTANT">Important</option>
        </select>
      </div>

        


      <button className="btn btn-primary d-flex justify-content-center" style={{width:"100%"}}>Add Note</button>
    </form>
  )
}

export default AddNotePage