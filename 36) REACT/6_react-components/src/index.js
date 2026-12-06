import React from "react";
import ReactDOM from "react-dom";
// import from other script. extension is not necessary
import Header from "./components/Header";
import List from "./components/List";
import Calculate from "./components/Calculate";

// **** FOR DETAILED REACT ARCHITECTURE
// https://github.com/airbnb/javascript/tree/master/react
// For Turkısh --> https://github.com/alioguzhan/react-style-guide

// In general, all the necessary components should be goupped and divided into sub-components
// for each script
// For each component, import React from "react"; should be imported
// The defined component functions can be exported into index script with
// export deafult <FUNCTIONNAME>

// Component script extension should be "JSX"

// One of the main advantage of using component re-usability

ReactDOM.render(
  <div>
    <Header /> {/* imported file can be used as this way */}
    <List />
    <List />
    <Calculate />
  </div>,
  document.getElementById("root")
);
