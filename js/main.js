'use strict'

// TODO: render the board in an HTML table
// TODO: add class 'occupied'
// TODO: add toggle game btn
// TODO: click on a TD with LIFE upgrade to SUPER_LIFE which never dies
// TODO: click on LIFE blows up the negs around it

const GAME_FREQ = 1000
const LIFE = '🎃'
const SUPER_LIFE = '🦑'

// The Model
var gBoard
var gGameInterval


function init() {
    gBoard = createBoard()
    renderBoard(gBoard)
    // if (gGameInterval) clearInterval(gGameInterval)
    // gGameInterval = setInterval(play, GAME_FREQ)
}


function play() {
    gBoard = runGeneration(gBoard)
    renderBoard(gBoard)
}

function onToggleGame(elBtn) {
    if (gGameInterval) {
        clearInterval(gGameInterval)
        gGameInterval = 0
    } else {
        gGameInterval = setInterval(play, GAME_FREQ)
    }

    elBtn.innerText = gGameInterval ? 'Pause' : 'Resume'
}

function createBoard() {
    var board = []

    for (var i = 0; i < 8; i++) {
        board.push([])
        
        for (var j = 0; j < 8; j++) {
            board[i][j] = (Math.random() > 0.5) ? LIFE : ''
        }
    }
    return board
}

function renderBoard(board) {
    
    const elTable = document.querySelector('tbody')
    var strHtml = ''

    for (var i = 0; i < board.length; i++){
        strHtml += `\n<tr>`
        for (var j = 0; j < board[i].length; j++){
            var currCell = board[i][j]
            var classStr = currCell ? 'occupied' : ''

            strHtml += `\n\t<td 
                onclick="onCellClicked(this, ${i}, ${j})" 
                data-i="${i}" data-j="${j}"
                class=${classStr}>${currCell}</td>`
        }
        strHtml += `\n</tr>`
    }
    
    // console.log(strHtml)
    elTable.innerHTML = strHtml
    // console.table(board)
}

function onCellClicked(elCell, i, j) {
    if (gBoard[i][j] !== LIFE) return

    // Updating the Model
    gBoard[i][j] = SUPER_LIFE

    // Updating the DOM
    elCell.innerText = SUPER_LIFE

    blowupNegs(i, j)
}

function blowupNegs(rowIdx, colIdx) {
    for (var i = rowIdx - 1; i <= rowIdx + 1; i++){
        if (i < 0 || i >= gBoard.length) continue

        for (var j = colIdx - 1; j <= colIdx + 1; j++){
            if (j < 0 || j >= gBoard[i].length) continue
            if (i === rowIdx && j === colIdx) continue

            if (gBoard[i][j] === LIFE) {
                
                // Updating the Model
                gBoard[i][j] = ''

                // Updating the DOM
                const elCell = document.querySelector(`[data-i="${i}"][data-j="${j}"]`)
                elCell.innerText = `💥`
            }
        }
    }
}

function runGeneration(board) {
    var newBoard = copyMat(board)

    for (var i = 0; i < board.length; i++) {
        for (var j = 0; j < board[0].length; j++) {
    
            var numOfNeighbors = countNeighbors(i, j, board)
    
            if ((numOfNeighbors > 2) && (numOfNeighbors < 6)) {
                if (board[i][j] === '') newBoard[i][j] = LIFE
            }
            else if (board[i][j] === LIFE) newBoard[i][j] = ''
        }
    }
    return newBoard
}

function countNeighbors(rowIdx, colIdx, mat) {
    var negCount = 0

    for (var i = rowIdx - 1; i <= rowIdx + 1; i++) {
        if (i < 0 || i >= mat.length) continue

        for (var j = colIdx - 1; j <= colIdx + 1; j++) {
            if (j < 0 || j >= mat[i].length) continue
            if (i === rowIdx && j === colIdx) continue
            if (mat[i][j] === LIFE) negCount++
        }
    }
    return negCount
}