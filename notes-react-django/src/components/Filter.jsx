import React from 'react'

const Filter = ({selectFilter}) => {
  return (
    <div className="container" style={{width: "500px", margin: "20px auto"}}>
        <select className="form-select" aria-label="Default select example" style={{height: "50px"}} onChange={(e)=> selectFilter(e.target.value)}>
          <option>Filter Notes</option>
          <option value="BUSINESS">Business</option>
          <option value="PERSONAL">Personal</option>
          <option value="IMPORTANT">Important</option>
        </select>
      </div>
  )
}

export default Filter