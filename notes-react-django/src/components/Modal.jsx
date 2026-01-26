import './modal.css'
import { useNavigate } from 'react-router-dom'
import { toast } from "react-toastify";
const Modal=({handleSubmit,deleteNote})=> {

  const navigate=useNavigate()

  let handleDelete =()=>{
    deleteNote()
    toast.info('Note eliminada perfectamente');
    navigate('/')
    window.location.reload(false);
    
  }

  return (
    <div className="c-modal-overlay">
      <div className="c-modal">
        <button className="close-button" onClick={handleSubmit}>×</button>
        <div className="c-modal-content">
          <h2>Delete Note</h2>
          <p>Are you you want to Delete this note?</p>
          <span className="d-flex justify-content-center">
            <button className="btn btn-danger me-3"  onClick={handleDelete}>Delete</button>
            <button className="btn btn-primary" onClick={handleSubmit}>Cancel</button>
          </span>
        </div>
      </div>
    </div>
  )
}

export default Modal