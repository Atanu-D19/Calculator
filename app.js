let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");

let string = "";
let arr = Array.from(buttons);
arr.forEach((button) => {
  button.addEventListener("click", (a) => {
    const btn = a.target.innerHTML;
    if (btn == "=") {
      try {
        // convert display operators to JS operators before eval
        let expression = string.replace(/×/g, "*").replace(/÷/g, "/");
        string = eval(expression);
        input.value = string;
      } catch (e) {
        input.value = "Error";
        string = "";
      }
    } else if (btn == "AC") {
      string = "";
      input.value = string;
    } else if (btn == "DEL") {
      string = string.substring(0, string.length - 1);
      input.value = string;
    } else {
      string += btn;
      input.value = string;
    }
  });
});
