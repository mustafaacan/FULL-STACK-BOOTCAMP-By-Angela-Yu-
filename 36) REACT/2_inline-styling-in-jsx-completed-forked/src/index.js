import React from "react";
import ReactDOM from "react-dom";

// For CSS References --> https://www.w3schools.com/cssref/index.php
// For CSS Font --> https://www.w3schools.com/cssref/pr_font_font-size.php

// INLINE USAGE
/*
1) the style property should be defined as object and tend to camel case syntax isntead of using "-"
2) Additional features can be defined as classical object methods such obj[key]=... or obj.key=....
3) To add the property list into target tag, {} (not object definition, property definition) should be used.
 */

const customStyle = {
  color: "red",
  fontSize: "20px",
  border: "1px solid black",
};

customStyle.color = "blue";

const morning = {
  color: "red",
};

const afternoon = {
  color: "green",
};

const evening = {
  color: "blue",
};

const tm = new Date().getHours();

ReactDOM.render(
  <div>
    <h1 style={customStyle}>Hello World!</h1>
    <h3>Current Time : {tm}</h3>
    {tm >= 0 && tm < 12 && <h4 className={morning}>Good Morning</h4>}
    {tm >= 12 && tm < 18 && <h4 className={afternoon}>Good Afternoon</h4>}
    {tm >= 18 && tm <= 23 && <h4 className={evening}>Good Evening</h4>}
  </div>,
  document.getElementById("root")
);
