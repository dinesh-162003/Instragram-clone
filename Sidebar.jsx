import React from 'react'
import { useNavigate } from 'react-router'

function Sidebar() {

  const navigate = useNavigate();
  return (
    <div className='sidebar'>
        <div className='sidebar-top'>
            <img className="logo-text" src="src\assets\instragram-logo.png" alt="" />
            <div><i class="bi bi-house-door"></i>Home</div>
            <div><i class="bi bi-search"></i>Search</div>
            <div><i class="bi bi-compass"></i>Explore</div>
            <div><i class="bi bi-play-btn"></i>Reels</div>
            <div><i class="bi bi-chat-dots"></i>Messages</div>
            <div><i class="bi bi-heart"></i>Notifications</div>
            <div><i class="bi bi-plus-square"></i>Create</div>
            <div onClick={() => {navigate('/profile')}}><i class="bi bi-person-circle"></i>Profile</div>            
        </div>
        <div className="sidebar-bottom">
            <div><i class="bi bi-threads"></i>Threads</div>
            <div><i class="bi bi-list"></i>More</div>
        </div>
    </div>
  )
}

export default Sidebar