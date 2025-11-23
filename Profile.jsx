import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios';



function Profile() {

  const [profile,setprofile] = useState(null);

  const [followers,setfollowers] = useState([]);

  const [unfollowed, setunfollowed] = useState(0);

  function onchangeHandle(e){
        setprofile(prev => ({
            ...prev,
            [e.target.name]:e.target.value     
        })
    )
  }

  const Handleupdate = async() => {
    axios.put(`http://localhost:3000/profile`,profile)
    .then(alert("updated"))
    .catch(err => console.log(err))
  }

  const Handleunfollow = async(id) => {
    axios.delete(`http://localhost:3000/followers/${id}`)
    .then(alert("unfollowed"))
    .then(setunfollowed(!unfollowed))
    .catch(err => console.log(err));
  }



  useEffect(() => {
    axios.get('http://localhost:3000/profile')
    .then(data => {setprofile(data.data); console.log(data.data)})
    .catch(err => console.log(err));

    axios.get(`http://localhost:3000/followers`)
    .then(data => {setfollowers(data.data); console.log(data.data)})
    .catch(err => console.log(err));
  },[unfollowed])

  return (
    <div>
        {profile ? (
            <div key={profile.id} className='profile_container'>
                    <img className='' src={profile.profileImage} alt="" />
                    <h5>{profile.user}</h5>
                    <input onChange={onchangeHandle} type="text" name='user' value={profile.user}/>
                    <input onChange={onchangeHandle} type="text" name="profileImage" value={profile.profileImage} />
                    <button onClick={Handleupdate} className='btn btn-primary'>update</button>
            </div>
        ):(
            <div>Loading...</div>
        )}
        {followers.length > 0 ? (
            followers.map((follower) => (
                <div key={follower.id} className='d-flex'>
                        <div>{follower.user}</div>
                        <button onClick={() => {Handleunfollow(follower.id)}}>unfollow</button>
                </div>
            ))
        ):(
            <div>Loading followers...</div>
        )}
    </div>
  )
}

export default Profile