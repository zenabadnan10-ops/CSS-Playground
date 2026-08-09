const magicBtn = document.getElementById("magic-btn");
const stylesNum = document.getElementById("styles-unlocked");

const changeStyle = (num) => {
    if(num === 5){
        stylesNum.innerText = 1;
        magicBtn.classList.remove("pink-btn");
        magicBtn.classList.remove("red-btn");
        magicBtn.classList.remove("yellow-btn");
        magicBtn.classList.remove("purple-btn");
        return;
    }

    switch(num) {
        case 1: magicBtn.classList.add("purple-btn");
                break;
        case 2: magicBtn.classList.add("yellow-btn");
                break;
        case 3: magicBtn.classList.add("red-btn");
                break;
        case 4: magicBtn.classList.add("pink-btn");
                break;
    }

    num++;
    stylesNum.innerText = num;

}

magicBtn.addEventListener("click", () => {
    changeStyle(Number.parseInt(stylesNum.innerText));
});