import "../style.css"

const navbar = () => {
  return (
    <div className='parent'>
        <div className='logo'>
             <i class="fa-pixel fa-regular fa-face-smile"></i>
        </div>
        <div className='link'>
             <div className="links">Home</div>
            <div className="links">Contact</div>
            <div className="links">Blog</div>
            <div className="links">Support</div>
           
        </div>
        <div className='log'>
              LogIn
        </div>
        
    </div>
  )
}

export default navbar
