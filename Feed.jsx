import React, { useEffect, useState } from 'react'

function Feed() {

  const [Posts,setPosts]=useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/posts')
    .then(data => data.json())
    .then(data => setPosts(data))
    .catch(error => console.log(error));
  });

  return (
    <div>
        {Posts.length >0 ? 
        (
            <div className='user_posts'>
                {Posts.map((post) => (
                    <div key={post.id} className='users_post'>
                        <div className='profile_tag'>
                            <img className="profile_img" src={post.profileImage} alt="" />
                            <p>{post.user}</p>
                        </div>
                        <div>
                            <img className='user_post' src={post.image} alt="" />
                        </div>
                        <div>
                            <i className="bi bi-heart"></i>
                            <i className="bi bi-chat"></i>
                            <i class="bi bi-send"></i>
                        </div>
                        <div>{post.likes} likes</div>
                        <div>{post.caption}</div>

                    </div>
                ))}
            </div>
        ):(
            <div>
                Loading Posts
            </div>
        )}
    </div>

    
  )
}



export default Feed