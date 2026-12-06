import react from "react";
import { createRoot } from "react-dom/client";
//render(WHAT TO SHOW, WHERE TO SHOW);
// CAUTION: Using Div element for multiple tags is essential
const root = createRoot(document.getElementById("root"));
root.render(
  <div>
    <h1>My Favorite Food</h1>
    <ul>
      <li>Bacon</li>
      <li>Jamon</li>
      <li>Noodles</li>
    </ul>
  </div>
);
