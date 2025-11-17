const container = document.querySelector(".container");

for (let i = 1; i <= 15; i++) {
    for (let j = 1; j <= 15; j++) {
        setNumber(i, j);
    }
}

function setNumber(row, col) {
    const numberSpan = document.createElement("span");
    numberSpan.classList.add("number");
    const value = row * col;

    if (row === 1) {
        numberSpan.textContent = col;
    } else if (col === 1) {
        numberSpan.textContent = row;
    } else {
        numberSpan.textContent=(value);
    }

    if ((1 <= row && row <= 10) && (1 <= col && col <= 10)) {
        numberSpan.dataset.tooltip = `${row} × ${col} = ${value}`;
    } else if (10 < col) {
        const rem = col % 10;
        numberSpan.dataset.tooltip = `${row} x ${col} = ${row} x (${10} + ${rem}) = ${row} x ${10} + ${row} x ${rem} = ${row * 10} + ${row * rem} = ${value}`;
    } else if (10 < row && col < 10) {
        const rem = row % 10;
        numberSpan.dataset.tooltip = `${row} x ${col} = (${10} + ${rem}) x ${col}  = ${10} x ${col} + ${rem} x ${col} = ${col * 10} + ${col * rem} = ${value}`;
    } else if (col === 10) {
        numberSpan.dataset.tooltip = `${row} × ${col} = ${value}`;
    }

    setposition(numberSpan, row, col);
    container.append(numberSpan);
}

function setposition(element, row, col) {
    element.style.gridRow = row;
    element.style.gridColumn = col;
}