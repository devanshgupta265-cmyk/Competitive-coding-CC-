let container = document.getElementById("array");
let arr = [];

function createArray() {
  container.innerHTML = "";
  arr = [];

  let input = document.getElementById("inputArray").value;

  if (!input) {
    alert("Please enter numbers!");
    return;
  }


  arr = input.split(",").map(num => parseInt(num.trim()));

  if (arr.some(isNaN)) {
    alert("Invalid input! Enter numbers separated by commas.");
    return;
  }

  arr.forEach(value => {
    let bar = document.createElement("div");
    bar.style.height = value * 3 + "px"; // scale height
    bar.classList.add("bar");
    bar.innerText = value;

    container.appendChild(bar);
  });
}

async function bubbleSort() {
  let bars = document.getElementsByClassName("bar");

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {

      bars[j].style.background = "red";
      bars[j + 1].style.background = "red";

      await new Promise(resolve => setTimeout(resolve, 300));

      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;

        bars[j].style.height = arr[j] * 3 + "px";
        bars[j + 1].style.height = arr[j + 1] * 3 + "px";

        bars[j].innerText = arr[j];
        bars[j + 1].innerText = arr[j + 1];
      }

      bars[j].style.background = "blue";
      bars[j + 1].style.background = "blue";
    }

    bars[arr.length - i - 1].style.background = "green";
  }
}