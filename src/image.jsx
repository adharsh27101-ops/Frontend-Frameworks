
import React from 'react'
import "./style.css"

const Image = () => {
  return (
    <div>
      <img 
        className='img'
        src="https://i.pinimg.com/736x/7b/a1/fa/7ba1fa98e259a961a426915b5be94255.jpg" 
        alt="Ronaldo"
      />
      
      <div className="content">
          <div className="text">
               <h1>RONALDO</h1>
          </div>
          <div className="button">
                 <button className='btn'>Let's Go</button>
          </div>
      </div>
      <div className='img_1'>
        <img className='im_1' src='https://i.pinimg.com/736x/f9/3e/af/f93eaf40d1199c205b4f78b24541ffa0.jpg'></img>
      </div>
    </div>
    

  )
}

export default Image
