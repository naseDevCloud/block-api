import React from 'react'
import Filter from '../components/Filter'
import NoteCardContainer from '../components/NoteCardContainer'

const HomePage = ({data, loading, selectFilter, filterNote}) => {
  return (
    <>
    
    {data.length < 1 ? <h3 style={{textAlign:'center'}}>No se ha encontrado ninguna nota</h3>:<Filter selectFilter={selectFilter}/>}
    <NoteCardContainer notes={data} loading={loading}/>
    </>
  )
}
export default HomePage