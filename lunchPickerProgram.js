let lunches = [];

function addLunchToEnd(arr, str) {
  let lunchEnd = arr.push(str) - 1;
  console.log(arr[lunchEnd] + " added to the end of the lunch menu.");
  return arr;
}

function addLunchToStart(arr, str) {
  arr.unshift(str);
  console.log(arr[0] + " added to the start of the lunch menu.");
  return arr;
}

function removeLastLunch(arr) {
  let removedLunch = arr.pop();
  if(removedLunch) {
    console.log(removedLunch + " removed from the end of the lunch menu.")
  } else {
    console.log("No lunches to remove.")
  }
  return arr;
}

function removeFirstLunch(arr) {
  let removedLunch = arr.shift();
  if(removedLunch) {
    console.log(removedLunch + " removed from the start of the lunch menu.")
  }else {
    console.log("No lunches to remove.")
  }
  return arr;
}

function getRandomLunch(arr) {
  let randLunch = arr[Math.floor(Math.random() * arr.length)];
  if(randLunch) {
    console.log("Randomly selected lunch: " + randLunch)
  }else {
    console.log("No lunches available.");
  }
}

function showLunchMenu(arr) { 
  if((arr.length === 0)) {
    console.log("The menu is empty.");
  }else {
    console.log("Menu items: " + arr.join(", "));
  }
}