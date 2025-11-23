import React from 'react'
import Sidebar from './Sidebar'
import Search from './search'
import Suggestion from './suggestion'


function App() {
  return (
    <div className="main-container">
      <div className='sidebar'><Sidebar/></div>
      <div className="search"><Search/></div>
      <div className='suggestion'><Suggestion/></div>
    </div>
  )
}

export default App