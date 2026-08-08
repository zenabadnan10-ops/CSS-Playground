const minusRowsBtn = document.getElementById("minus-rows-btn");
const plusRowsBtn = document.getElementById("plus-rows-btn");
const rows = document.getElementById("rows");

const minusColumnsBtn = document.getElementById("minus-column-btn");
const plusColumnsBtn = document.getElementById("plus-column-btn");
const columns = document.getElementById("columns");

const minusGapBtn = document.getElementById("minus-gap-btn");
const plusGapBtn = document.getElementById("plus-gap-btn");
const gap = document.getElementById("gap");

const grid = document.getElementById("grid-preview");

const imgs = [
    document.getElementById("img-1"),
    document.getElementById("img-2"),
    document.getElementById("img-3"),
    document.getElementById("img-4"),
    document.getElementById("img-5"),
    document.getElementById("img-6"),
    document.getElementById("img-7"),
    document.getElementById("img-8"),
    document.getElementById("img-9"),
]

const rowsIncDec = (operation, num) => {

    if((operation === "plus" && num === 3) || (operation === "minus") && num === 1) {
        return;
    }

    if(operation === "plus"){
        rows.innerText = "";
        rows.innerText = num + 1;


    } else {
        rows.innerText = "";
        rows.innerText = num - 1;
    }

    updateGrid();
}

const columnsIncDec = (operation, num) => {

    if((operation === "plus" && num === 3) || (operation === "minus") && num === 1) {
        return;
    }

    if(operation === "plus"){
        columns.innerText = "";
        columns.innerText = num + 1;


    } else {
        columns.innerText = "";
        columns.innerText = num - 1;
    }

    updateGrid();
}

const gapIncDec = (operation, num) => {

    if((operation === "plus" && num === 10) || (operation === "minus") && num === 1) {
        return;
    }

    if(operation === "plus"){
        gap.innerText = "";
        gap.innerText = (num + 1) + "px";
    } else {
        gap.innerText = "";
        gap.innerText = (num - 1) + "px";
    }

    updateGrid();
}

const updateGrid = () => {
    const rowCount = Number.parseInt(rows.innerText);
    const columnCount = Number.parseInt(columns.innerText);
    const gapSize = Number.parseInt(gap.innerText);

    const imageCount = rowCount * columnCount;

    grid.style.gridTemplateRows = `repeat(${rowCount}, 1fr)`;
    grid.style.gridTemplateColumns = `repeat(${columnCount}, 1fr)`;
    grid.style.gap = `${gapSize}px`;

    imgs.forEach((img, index) => {
        img.style.display = index < imageCount ? "" : "none";
    });
};


minusRowsBtn.addEventListener("click", () => {
    rowsIncDec("minus", Number.parseInt(rows.innerText));
});

plusRowsBtn.addEventListener("click", () => {
    rowsIncDec("plus", Number.parseInt(rows.innerText));
})

minusColumnsBtn.addEventListener("click", () => {
    columnsIncDec("minus", Number.parseInt(columns.innerText));
});

plusColumnsBtn.addEventListener("click", () => {
    columnsIncDec("plus", Number.parseInt(columns.innerText));
})

minusGapBtn.addEventListener("click", () => {
    gapIncDec("minus", Number.parseInt(gap.innerText.slice(0, -2)));
});

plusGapBtn.addEventListener("click", () => {
    gapIncDec("plus", Number.parseInt(gap.innerText.slice(0, -2)));
})