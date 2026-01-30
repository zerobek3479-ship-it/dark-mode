import React, { useState } from "react";
import "./Sitebar.css";
import lider from "../../assets/lider.png";

const Sitebar = ({ data }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isDark, setIsDark] = useState(false);
  
  
  return (
        <div className={`sidebar ${isOpen ? 'open' : 'closed'} ${isDark ? 'dark' : 'light' } `}>

      <div className="bistro">
        <img src={lider} alt="as" />
        <h3  className='bristo'>Bistro</h3>
      </div>
       <div className="btns">
        <button className="bos-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "❮ Yoping" : "Oching ❯"}
        </button> 

         <button className="bos-btn" onClick={() => setIsDark(!isDark)}>
          {isDark ? "🌞 Light" : "🌙 Dark"}
        </button> 
       </div>
      <p className='main'>main</p>
      {data.map((item, index) => {
        return (
          <div key={index} className="gap" >
            <p>{item.icon}</p>
            {isOpen && <h4 >{item.title}</h4>}
          </div>
          
        );
        
      })}
    </div>
  );
};

export default Sitebar;
