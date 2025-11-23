import React, { useState,useEffect } from 'react'
import { useNavigate } from 'react-router';

function Stories() {

  const navigate=useNavigate();

  let tot =0;

  const [stories,setStories]=useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/story')
    .then(data => data.json())
    .then(data => setStories(data))
    .catch((err) => console.log(err));
  },[])


  return (
    <div className='status'>
        <div className='d-none'>
        {tot=stories.length}
          </div>
        {stories.length > 0 ? (
          
          stories.map((story) => (
            <div key={story.id} onClick={() => {navigate(`/story/${story.id}/${tot}`)}} className='stories_image'>
                <div className='gradient-border'>
                    <img className='story_image' src={story.profileImage} alt="" />
                </div>
                <div className='text-truncate' style={{width:"50px"}}>{story.user}</div>
            </div>
          ))
        ):(
          <div>Loading..</div>
        )}
    </div>
  )
}

export default Stories