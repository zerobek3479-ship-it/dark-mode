import "./Header.css"

import img from "../../assets/image.png"
const Header = () => {
  return (
     <header className='header'>
      <div className="header-left">
        <div className="search">
          <span>🔍</span>
          <input className='border' type="text" placeholder="Search" />
        </div>
      </div>
      <div className="header-right">

        <div className="header-right">
        <div className="nav-icon">🏠</div>
        <div className="nav-icon">🔔</div>
        <div className="nav-icon">⛶</div>
        <div className="nav-icon">📃</div>
        <div className="weather">☁️ 15°</div>
        <div className="akaunt">
          <div className="img">
          </div>
          <img src={img} alt="шьп" />
          <div className="inson">
            <span className="ism">Jhon Galleries</span>
            <span className="admin">
              <select className='select' name="" id="">
              <option value="">admin</option>
              </select>
              </span>
          </div>
        </div>
      </div>
      </div>
      
    </header>
  )
}

export default Header
