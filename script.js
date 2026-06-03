const board = document.getElementById("board");
const imageInput = document.getElementById("imageInput");

let pieces = [];
let moves = 0;

let draggedPiece = null;

imageInput.addEventListener("change", loadImage);

function loadImage(event){

    const file = event.target.files[0];

    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(e){

        createPuzzle(e.target.result);

    };

    reader.readAsDataURL(file);
}

function createPuzzle(image){

    board.innerHTML = "";

    pieces = [];

    for(let row=0; row<3; row++){

        for(let col=0; col<3; col++){

            const piece = document.createElement("div");

            piece.classList.add("piece");

            piece.draggable = true;

            piece.style.backgroundImage =
            `url(${image})`;

            piece.style.backgroundPosition =
            `${-col*200}px ${-row*200}px`;

            piece.dataset.correct =
            row * 3 + col;

            pieces.push(piece);
        }
    }

    shuffle(pieces);

    pieces.forEach(piece=>{

        board.appendChild(piece);

        piece.addEventListener("dragstart", dragStart);

        piece.addEventListener("dragover", dragOver);

        piece.addEventListener("drop", drop);

    });
}

function shuffle(array){

    for(let i=array.length-1;i>0;i--){

        const j =
        Math.floor(Math.random()*(i+1));

        [array[i],array[j]] =
        [array[j],array[i]];
    }
}

function dragStart(){

    draggedPiece = this;
}

function dragOver(e){

    e.preventDefault();
}

function drop(){

    const tempBg =
    this.style.backgroundPosition;

    const tempCorrect =
    this.dataset.correct;

    this.style.backgroundPosition =
    draggedPiece.style.backgroundPosition;

    this.dataset.correct =
    draggedPiece.dataset.correct;

    draggedPiece.style.backgroundPosition =
    tempBg;

    draggedPiece.dataset.correct =
    tempCorrect;

    moves++;

    document.getElementById("moves")
    .innerText = "Ходы: " + moves;

    checkWin();
}

function checkWin(){

    const current =
    document.querySelectorAll(".piece");

    let win = true;

    current.forEach((piece,index)=>{

        if(Number(piece.dataset.correct)!==index){

            win = false;
        }

    });

    if(win){

        alert("🎉 Пазл собран!");
    }
}