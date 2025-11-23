import axios from 'axios';
import React, { useEffect, useState } from 'react'

function suggestion() {

  const [profile,setprofile]=useState(null);
  const [suggestions,setsuggestions]=useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/profile")
    .then((data) => {
      return data.json();
    })
    .then((data) => {
      setprofile(data);
    })
    .catch((err) => {
      console.log(err);
    })
  })

  useEffect(() => {
    fetch("http://localhost:3000/suggestions")
    .then((data) => {
      return data.json();
    })
    .then((data) => {
      setsuggestions(data);
    })
    .catch((err) => {
      console.log(err);
    })
  },[])

  const Handlefollow =async(id,user) =>{
      axios.post('http://localhost:3000/followers',{"id":id,"user":user})
      .then(alert('updated'));

  } 

  return (
    <div>
        <div className='profile_display'>
            { profile ? (
              <div key={profile.id}>
                  <div className='profile_switch'>
                    <div className='profile_component'>
                      <img src={profile.profileImage} alt="" />
                      <div>{profile.user}</div>
                    </div>
                    <div className='switch_button'>switch</div>
                  </div>
              </div>
              ) : (
               <div>Loading..</div>
              )}
              <div className='user_suggest'>
                  <p>Suggested for you</p>
                  <b>See All</b>
              </div>
              {suggestions.length > 0 ? (
                  <div>
                      {suggestions.map((suggest) => (
                          <div key={suggest.id} className='suggest_outer'>
                                <div className='suggest_outer1'>
                                    <img src={suggest.profileImage} alt="" />
                                    <div>{suggest.user}</div>
                                </div>
                                <a href="" onClick={() => {Handlefollow(suggest.id,suggest.user)}}>Follow</a>
                          </div>
                      ))}
                  </div>
              ):(
                  <div>no</div>
              )}


                
        </div>
    </div>
  )
}

export default suggestion