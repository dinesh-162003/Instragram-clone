import React, { useEffect, useState } from 'react'
import {useParams,Link,useNavigate} from 'react-router-dom'

function Viewstory() {

  const {id,tot} =useParams();

  const navigate=useNavigate();

  const [story,setstory]=useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/story/${id}`)
    .then((data) => data.json())
    .then(data => setstory(data))
    .catch(err => console.log(err))
  },[id])

  if(id>tot || id<=0){
    navigate('/');
  }

  
  
  
  return (
    <div>
      {story ? (
        <div key={story.id} className="story_images">
            <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}><i className="bi bi-arrow-left-circle-fill"></i></Link>
            <img src={story.image} alt="" />
            <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}`}><i className="bi bi-arrow-right-circle-fill"></i></Link>

        </div>
      ) :(
        <div>Loading...</div>
      )}
    </div>
  )

}
export default Viewstory