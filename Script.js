// function isValid(str) {
//   const stack = [];
//   let char;

//   // map of matchers
//   const pairs = {
//     ")": "(",
//     "}": "{",
//     "]": "[",
//   };

//   for (char of str) {
//     // if opener in , push to stack
//     if (char === "(" || char === "{" || char === "[") {
//       stack.push(char);
//     }
//     // if closer
//     else if (char === ")" || char === "}" || char === "]") {
//       // stack empty = no opener to match
//       if (stack.length === 0) {
//         return false;
//       }

//       const lastOpener = stack.pop();

//       // check if it matches
//       if (lastOpener !== pairs[char]) {
//         return false;
//       }
//     }
//   }

//   // stack must be empty at the end
//   return stack.length === 0;
// }

// //---- output---
// console.log(isValid("{ [ ] ( ) }"));
// console.log(isValid("{ [ }"));
// console.log(isValid(")"));
// console.log(isValid("{ [ ( ] ) }"));
// console.log(isValid("([)]"));

// --- final Code---
var isvalid = function (s) {
  let stack = [];
  for (let i = 0; i < s.length; i++) {
    let char = s[i];
    if (char === "(" || char === "{" || char === "[") {
      stack.push(char);
    } else {
      let prevVal = stack.pop();
      if (prevVal === "(" && char !== ")") return false;
      if (prevVal === "[" && char !== "]") return false;
      if (prevVal === "{" && char !== "}") return false;
      if (prevVal === undefined) return false;
    }
  }
  // return stack.length === 0;
};
console.log(isvalid("(){}}")); // false
console.log(isvalid(")"));
