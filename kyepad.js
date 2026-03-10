const rootContainer = document.getElementById("rootContainer");
const btnContainer = document.getElementById("btnContainer");
const textInput = document.getElementById("numContainer")

// creating grid
const createGrid = () => {
    for (let i = 0; i < 9; i++) {
        const newButton = createKey(i);
        btnContainer.append(newButton);
    }
}
//creating key
const createKey = (kyeValue) => {
    const newButton = document.createElement("button");
    newButton.innerHTML = kyeValue;
    newButton.className = "btn";
    return newButton;
}
// creating extra key

const extraKey = () => {
    const keyarr = ["*", "0", "#"];
    for (let i = 0; i < 3; i++) {
        let textToShow = keyarr[i];
        const newButton = createKey(textToShow);
        newButton.className ="btn"
        btnContainer.append(newButton);
    }
}

createGrid();
extraKey();