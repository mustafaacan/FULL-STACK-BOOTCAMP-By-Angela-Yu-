import React from "react";
import { createRoot } from "react-dom/client";

// for dynamic usage inside the HTML, we can give the variable within {} (not {$ })
// however, be aware of transferring the value to other functions.

const author = "Mustafa";
const currentYear = new Date().getFullYear();

const root = createRoot(document.getElementById("root"));
root.render(
  <div>
    <p>Created By {author}</p>
    <p>Copyright {currentYear}</p>
  </div>
);

// CAUTION : within JSX Expression expected (not Statement), these EXPRESSION usage are valid
// <h1>Hello {fName + " " + lName}!</h1>
// <h1>Hello {`${fName} ${lName}`}!</h1>
// <h1>Hello {Math.floor(Math.random() *  10)}!</h1>

// HOWEVER, these STATEMENT USAGES ARE INVALID.
/*
<div>
      {
        if (age >= 18) {
          "Yetişkin"
        }
      }
  </div>
*/

/*
FOR STATEMENT REQUIREMENTS, WE CAN SELECT THE OPTIONS

Statement	          JSX içerisinde kullanılabilen alternatif
if / else	           Ternary ? :
if	Logical          AND &&
for                 	map()
switch	JSX dışında     hesaplama veya fonksiyon
const / let tanımı	    JSX dışında tanımlama

OR LET WE HANDLE THE OUTPUT AND USE IT WITHIN JSX 

*/

/*  
function App() {

  const age = 20;

  let message;

  if (age >= 18) {

    message = "Yetişkin";

  } else {

    message = "Çocuk";

  }

  return <h1>{message}</h1>;
}

*/

// React renders booleans, null and undefined as empty content in JSX.
