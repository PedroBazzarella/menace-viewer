function spinBoard(boardString) {

    const newBoardArray = [
        boardString[6], boardString[3], boardString[0],
        boardString[7], boardString[4], boardString[1],
        boardString[8], boardString[5], boardString[2] 
    ];

    return newBoardArray.join('');
}

function mirrorBoard(boardString) {
    const newBoardArray = [
        boardString[2], boardString[1], boardString[0],
        boardString[5], boardString[4], boardString[3],
        boardString[8], boardString[7], boardString[6] 
    ];

    return newBoardArray.join('');
}

function findState(boardString, states) {
    let playNumber = boardString.split("b").length - 1; // Fixed typo: 'lenght' -> 'length'
    if (playNumber == 7) {
        for (let i = 0; i < states[3].length; i++) {
            let state = states[3][i];
            let testState = boardString;
            for (let j = 0; j < 4; j++) {
                if (testState == state || mirrorBoard(testState) == state) {
                    return i + 1;
                }
                testState = spinBoard(testState);
            }
        }
    } else if (playNumber == 5) {
        for (let i = 0; i < states[5].length; i++) {
            let state = states[5][i];
            let testState = boardString;
            for (let j = 0; j < 4; j++) {
                if (testState == state || mirrorBoard(testState) == state) {
                    return i + 1;
                }
                testState = spinBoard(testState);
            }
        }
    } else if (playNumber == 3) {
        for (let i = 0; i < states[7].length; i++) {
            let state = states[7][i];
            let testState = boardString;
            for (let j = 0; j < 4; j++) {
                if (testState == state || mirrorBoard(testState) == state) {
                    return i + 1;
                }
                testState = spinBoard(testState);
            }
        }
    }

    return -1;
}

let boardState = "bbbbbbbbb";
const board = document.getElementById("board");

board.addEventListener("click", function(event) {
    const target = event.target;

    targetText = target.textContent;

    if(targetText === "") {
        target.textContent = "x";
    } else if(targetText === "x") {
        target.textContent = "o";
    } else {
        target.textContent = "";
    }

    targetIndex = target.getAttribute("data-index");
    targetText = target.textContent;
    if(targetText == "") targetText = "b";
    boardState = boardState.substring(0, targetIndex) + targetText + boardState.substring(parseInt(targetIndex) + 1);
    
    const indexSpan = document.getElementById("index-span");
    indexSpan.textContent = findState(boardState, game_states);

    //chamar assíncrona aqui
});