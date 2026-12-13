import React from 'react'

const Card = (props) => {
  return (
    <div className="card">
      <div className="top">
        <img src={props.image} alt={props.user || 'profile'} />
        <h1>{props.user}</h1>
        <h3>{props.designation}</h3>
        <p>{props.description}</p>
        <button onClick={props.onHire}>Hire Me</button>
      </div>

      <div className="down">
        <div className="social1">
          <img src="https://pngimg.com/uploads/linkedIn/linkedIn_PNG7.png" alt="linkedin" />
          <h2>{props.lf}</h2>
          <p>Followers</p>
        </div>
        <div className="social2">
          <img src="https://tse2.mm.bing.net/th/id/OIP.G1fgK51j6ysZBE_ASdg7AwHaDt?r=0&pid=Api&h=220&P=0" alt="Twitter" />
          <h2>{props.tf}</h2>
          <p>Followers</p>
        </div>
        <div className="social1">
          <img src="https://tse1.mm.bing.net/th/id/OIP.dFrmtxIe8wpJzzflEUvQbAHaHc?r=0&pid=Api&h=220&P=0" alt="instagram" />
          <h2>{props.if}</h2>
          <p>Followers</p>
        </div>
      </div>
    </div>
  )
}

export default Card