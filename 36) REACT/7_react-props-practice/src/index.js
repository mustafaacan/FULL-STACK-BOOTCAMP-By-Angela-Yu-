import React from "react";
import ReactDOM from "react-dom";
import App from "./components/App";
import contacts from "./contacts";

/*
Caution : We can manage the attributes of tags but we cannot use
any non-existing attributes
For more info check the attribute list and their related tags
https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes
 */

// Caution: use Key for map functions instead of id
// Key attribute can be used for only specify for each components
// so we cannot use them within the component to render

ReactDOM.render(
  <div>
    <h2 className="heading">My Contacts</h2>

    {contacts.map((item,index)=>{
      return (<App key={index} contact={item} />)
    })}

  </div>,
  document.getElementById("root")
);


