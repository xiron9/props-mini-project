import { useState } from "react"

function Card({ id, name, info, image, price, removetour }) {
  const [readmore, setReadmore] = useState(false);  // ✅ Move useState to the top
  
  // ✅ Now we can safely use readmore after it's initialized
  const description = readmore ? info : `${info.substring(0, 200)}....`;

  function readmorehandler() {
    setReadmore(!readmore);
  }

  return (
    <div className="card">
      <img src={image} className="image" alt={name} />
      <div className="tourinfo">
        <div className="tourdetail">
          <h4 className="tourprice">₹{price}</h4>
          <h4 className="tourname">{name}</h4>
        </div>
        <div className="tourdesc">
          {description}
          <span className="read-more" onClick={readmorehandler}>
            {readmore ? "show less" : "read more"}
          </span>
        </div>
      </div> 
      <button className="btn-red" onClick={() => removetour(id)}>
        Not interested
      </button>
    </div>
  )
}

export default Card