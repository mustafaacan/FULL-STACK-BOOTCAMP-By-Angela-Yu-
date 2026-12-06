import React from "react";

function App({ contact }) {
  return (
    <div>
      <div className="card">
        <div className="top">
          <h2 className={contact.vip ? "name special":"name"}>{contact.name}
          {contact.vip && <span className="verified">✓</span>}
          </h2>
          <img src={contact.imgURL} className="circle-img" alt="avatar_img" />
        </div>
        <div className="bottom">
          <p className="info">{contact.phone}</p>
          <p className="info">{contact.email}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
