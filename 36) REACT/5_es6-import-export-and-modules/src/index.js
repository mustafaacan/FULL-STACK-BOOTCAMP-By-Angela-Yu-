import React from "react";
import ReactDOM from "react-dom";
import pi, { doublePi, triplePi } from "./math.js";
import add, {subs, multp, divide} from "./calculator.js";


ReactDOM.render(
  <div>
  <ul>
    <li>{pi}</li>
    <li>{doublePi()}</li>
    <li>{triplePi()}</li>
  </ul>
  <h2>Math Methods from calculator</h2>
  <ul>
    <li>{add(6,2)}</li>
    <li>{subs(6,2)}</li>
    <li>{multp(6,2)}</li>
    <li>{divide(6,2)}</li>
  </ul>
  </div>,
  document.getElementById("root")
);


/*
DEFAULT VS NAMED DEFINITION
In JavaScript, using export default is not mandatory.

JavaScript supports two main types of exports:
1. Named Export → Exports variables, functions, or classes by their names.
2. Default Export → Defines the default export of a module.


Named Export (Without Default)
We must use curly braces { } when importing named exports.
We must use the exact exported names unless we explicitly rename them.

import { sum as add } from "./math.js";


Default Export

** CAUTION: only one defult keyword can be defined for each scripts

import sum from "./math.js";

The most important difference is that default exports 
can be imported using any name.

import add from "./math.js";
OR
import calculate from "./math.js";

Can We Use Both in the Same File?
Yes! A JavaScript module can contain both named exports and 
one default export.

import divide, { sum, multiply } from "./calculator.js";

In this example:
- divide → Default Export
- sum → Named Export
- multiply → Named Export

** IN JS, default usage more common

function Header() {
  return <h1>Welcome!</h1>;
}
export default Header;

import Header from "./Header";


Which One Should You Use?
Here are my recommendations:

Use Named Exports when:
- A module contains multiple functions or variables.
- You are creating utility functions.
- You want consistent naming across your project.
- You want your IDE to provide clearer auto-import suggestions.
Use Default Exports when:
- A module has one primary responsibility.
- You are exporting a single React component.
- You want more flexibility when naming imports.
For example, in a React project, using default exports for page 
components and named exports for utility functions can be a 
reasonable convention.

However, many development teams prefer named exports everywhere 
because they provide more consistent naming and make 
refactoring easier.


Final Takeaway
Remember these three rules:

1. Named Export: export const name = ... → import { name } from "./file.js"
2. Default Export: export default name → import name from "./file.js"
3. Both Together: import defaultName, { namedExport } from "./file.js"

In short: export default is optional in JavaScript. 
It is simply a way to define the primary export of a module, 
making it possible to import that value without curly braces and 
under any name.

 */
