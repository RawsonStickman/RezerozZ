const guessbox = document.querySelector(".guessbox");

options = guessbox.querySelector(".options");
searchInp = guessbox.querySelector("input");

window.onload = function() {
    CD = new CharacterData()
    setCharacters()
    answer = loadDailyCharacterFetch();
};

//Array we will store the characters in
let characters = [];
let alreadyChosenCharacters = []
let characterDivs = []
let answer;
let numOfGuesses = 0

// Função removida - não exibe mais informações automaticamente

function addCharacter(characters)
{
    characterDivs = []

    //Adds all the characters to the options list
    //Will need to update in the future the IMG PATH
    //This will be used to reference the img path... of course
    characters.forEach(char => {
        let div = document.createElement('div');
        div.classList.add('character-item');
        div.innerHTML = `<div class="character-select">
                               <div>
                                   <img src="img/Character-Portraits/${char}.png">
                               </div>
                            <div>
                                ${char}
                            </div>
                            </div>`;
    
        div.addEventListener('click', function() {
            updateChoice(this, char);
        });
    
        options.appendChild(div);
        characterDivs.push(div);
    });
}

function addCharFromSearch(){
    let arr = [];
    let searchVal = searchInp.value.toLowerCase();

    if (searchVal != "")
    {
        arr = characters.filter(data => {
            return data.toLowerCase().split(' ').some(word => word.startsWith(searchVal.toLowerCase())) ||
                   data.toLowerCase().startsWith(searchVal.toLowerCase());
        });
    }

    //CLEAR THE OPTIONS DIV
    options.innerHTML = '';

    if (arr.length == 0 && searchVal != "")
    {
        options.innerHTML = '<p> No Character Found!! </p>';
        addCharacter(arr);
    } else {
        addCharacter(arr);
    }
}

prevInput = ""
searchInp.addEventListener("keyup", function(event){
    if (searchInp.value == prevInput){
        return;
    }
    prevInput = searchInp.value;

    addCharFromSearch();
})

searchInp.addEventListener('keydown', function(event){
    if (event.key == 'Enter'){
        if (characterDivs.length == 0){
            return
        }
        
        const selectedDiv = document.querySelector(".character-item.selected")
        
        if (selectedDiv == null){
            characterDivs[0].click();
        } else {
            selectedDiv.click();
        }
    }

    if (event.key == 'ArrowDown'){
        const selectedDiv = document.querySelector(".character-item.selected")

        if (selectedDiv == null){
            characterDivs[0].classList.toggle("selected");
        } else {
            indexOfDiv = characterDivs.indexOf(selectedDiv)
            clearSelections();
            if (indexOfDiv == (characterDivs.length - 1)){
                characterDivs[0].classList.toggle("selected");
            } else {
                characterDivs[indexOfDiv+1].classList.toggle("selected");
            }
        }
    }

    if (event.key == 'ArrowUp'){
        const selectedDiv = document.querySelector(".character-item.selected")

        if (selectedDiv == null){
            characterDivs[characterDivs.length - 1].classList.toggle("selected");
        } else {
            indexOfDiv = characterDivs.indexOf(selectedDiv)
            clearSelections();
            if (indexOfDiv == 0){
                characterDivs[characterDivs.length - 1].classList.toggle("selected");
            } else {
                characterDivs[indexOfDiv-1].classList.toggle("selected");
            }
        }
    }
});

searchInp.addEventListener('keydown', function(event){
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault();
    }
})

document.addEventListener('click', function(event) {
    // Check if the clicked element is not the div itself or a child of the div
    if (event.target !== options && !options.contains(event.target)
        && event.target !== searchInp && !searchInp.contains(event.target)) {
        if (!(document.activeElement == searchInp)){
            options.style.display = 'none';
        }
    }
});

searchInp.addEventListener('focus', function(){
    options.style.display = 'block';
});

function clearSelections() {
    let divs = options.querySelectorAll('.character-item');
    
    divs.forEach(div => {
        if (div.classList.contains('selected')) {
            div.classList.remove('selected');
        }
    });
}

document.querySelector('.guessed-answers-header').style.display = 'none';
function updateChoice(div, character)
{
    document.querySelector('.guessed-answers-header').style.display = 'block';
    numOfGuesses++;
    searchInp.value = '';
    prevInput = "";
    characterDivs = [];
    characters = characters.filter(item => item !== character);
    alreadyChosenCharacters.push(character);
    options.innerHTML = '';

    addGuessToDiv(sendGuess(character), loadCharacter(character))
}

function setCharacters(){
    characters = CD.loadCharacters()
}

function loadCharacterFetch(character_name){
    const data = {
        'Character' : character_name
    };

    return CD.loadCharacterStats(character_name)
}

async function loadCharacter(character_name){

    return loadCharacterFetch(character_name);
}

async function makeGuessFetch(character_name){
    let character_answer = await answer

    const data = {
        'Answer' : character_answer.Character,
        'Guess' : character_name
    };

    return CD.characterGuess(character_answer.Character, character_name)
}

async function sendGuess(character_name){
    let guess = await makeGuessFetch(character_name);
    return guess;
}

async function addGuessToDiv(guess_data, character_data){
    let answersDiv = document.querySelector(".user-answer");

    let GD = await guess_data
    let CD_data = await character_data

    // Removido console.log(GD) - não mostra mais dados automáticos

    if (GD['Guess'] == 'correct'){
        setTimeout(() => {
            correctGuessTriggered()
        }, 5000);
    }

    const squareContent = [
        "img/Character-Portraits/" + CD_data['Character'] + '.png',
        CD_data.Gender,
        CD_data.Race,
        CD_data.Height,
        CD_data.Age,
        CD_data.Afiliation,
        CD_data["Elemental Affinity"],
        CD_data["Divine Protection"],
        CD_data["Authority"]
    ];

    const info = [
        "Gender", "Race", "Height", "Age",
        "Afiliation", "Elemental Affinity",
        "Divine Protection", "Authority"
    ]

    const container = document.createElement('div');
    container.classList.add('square-container');

    let i = 0;

    divs = []
    squareContent.forEach(content => {
        const square = document.createElement('div');
        square.classList.add('square', 'square-answer-tile');
    
        const squareContent = document.createElement('div');
        squareContent.classList.add('square-content');

        if (i==0){
            let img = document.createElement('img');
            img.src = content;
            squareContent.append(img);
        } else {
            divs.push(square);
            square.classList.add('box-animation')
            square.classList.add('active');
            square.classList.add('animation-fix');
            squareContent.innerHTML = content;
            if (GD[info[i-1]] == "incorrect"){
                square.classList.add("guess-incorrect");
            } else if (GD[info[i-1]] == "partial"){
                square.classList.add("guess-partial");
            } else if (GD[info[i-1]] == "correct") {
                square.classList.add("guess-correct");
            }
        }

        i++;
    
        square.appendChild(squareContent);
        container.appendChild(square);
    });

    answersDiv.prepend(container);

    divs.forEach((div, index) => {
        setTimeout(() => {
            div.classList.remove('active');
        }, index * 700 + 100);

        //3 = AGE;  2 = HEIGHT;
        setTimeout(() => {
            div.classList.remove('animation-fix');

            if (index == 3){
                if (GD["AgeArrow"] == 'higher'){
                    div.classList.add('square-up')
                } else if (GD["AgeArrow"] == 'lower'){
                    div.classList.add('square-down')
                } else if (GD['AgeArrow'] == 'undefined'){
                    div.classList.add('square-unknown')
                }
            }

            if (index == 2){
                if (GD["HeightArrow"] == 'higher'){
                    div.classList.add('square-up')
                } else if (GD["HeightArrow"] == 'lower'){
                    div.classList.add('square-down')
                } else if (GD['HeightArrow'] == 'undefined'){
                    div.classList.add('square-unknown')
                }
            }

        }, index * 700 + 100 + 350);
    });
}


function loadDailyCharacterFetch() {
    return CD.loadCharacterStats(CD.getDailyCharacter())
}

async function loadWinningDiv(){
    let charAnswer = await answer
    charAnswer = charAnswer['Character']

    let winningDiv = document.querySelector('.win-screen');

    let imgtextdiv = document.createElement('div')
    imgtextdiv.classList.add("win-answer")

    let imgdiv = document.createElement('div');
    let portrait = document.createElement('img');
    portrait.src = "img/Character-Portraits/" + charAnswer + '.png';
    imgdiv.appendChild(portrait)

    let textdiv = document.createElement('div');
    let spanElement = document.createElement('span');
    let brElement = document.createElement('br');
    let spanElement2 = document.createElement('span');
    spanElement.classList.add("win-answer-text");
    spanElement2.classList.add("win-answer-name");
    spanElement.textContent = "You guessed";
    spanElement2.textContent = charAnswer;

    textdiv.appendChild(spanElement)
    textdiv.appendChild(brElement)
    textdiv.appendChild(spanElement2)

    imgtextdiv.appendChild(imgdiv)
    imgtextdiv.appendChild(textdiv)

    let nbdiv = document.createElement('div');
    nbdiv.classList.add("nb-trys")
    nbdiv.textContent = "You took " + numOfGuesses + " number of tries"

    let timerdiv = document.querySelector('.timer-info');

    winningDiv.appendChild(imgtextdiv)
    winningDiv.appendChild(nbdiv)

    winningDiv.appendChild(timerdiv)
}

// NOVA FUNÇÃO: Inicia uma nova partida
function startNewGame() {
    // Finaliza a partida atual (se houver)
    CD.finishCurrentGame();
    
    // Limpa o estado do jogo
    numOfGuesses = 0;
    alreadyChosenCharacters = [];
    characters = CD.loadCharacters();
    
    // Limpa as respostas anteriores
    document.querySelector(".user-answer").innerHTML = '';
    document.querySelector('.guessed-answers-header').style.display = 'none';
    
    // Esconde a tela de vitória
    document.querySelector('.win-screen').style.display = 'none';
    document.querySelector('.guessbox').style.display = 'block';
    
    // Limpa o campo de busca
    searchInp.value = '';
    options.innerHTML = '';
    
    // Carrega nova resposta
    answer = loadDailyCharacterFetch();
    
    // Removido console.log automático
}

function correctGuessTriggered(){
    let winningDiv = document.querySelector('.win-screen');
    winningDiv.style.display = 'flex';
    loadWinningDiv()
    document.querySelector('.guessbox').style.display = 'none';
    document.querySelector('.countdown').scrollIntoView({
        behavior: 'smooth'
    });
    
    // NOVA ADIÇÃO: Adiciona botão para nova partida
    setTimeout(() => {
        if (!document.querySelector('.new-game-btn')) {
            let newGameBtn = document.createElement('button');
            newGameBtn.innerHTML = '🎮 Nova Partida';
            newGameBtn.className = 'new-game-btn';
            newGameBtn.style.cssText = `
                background: var(--primary-color);
                border: none;
                padding: 10px 20px;
                margin-top: 1rem;
                border-radius: 5px;
                color: black;
                font-weight: bold;
                cursor: pointer;
                font-size: 1rem;
            `;
            newGameBtn.onclick = startNewGame;
            winningDiv.appendChild(newGameBtn);
        }
    }, 1000);
}

// FUNÇÕES PARA DEBUG NO CONSOLE
window.showAnswer = function() {
    const dailyChar = CD.getCurrentGameCharacter();
    console.log("🎯 RESPOSTA:", dailyChar);
    return dailyChar;
}

window.showAllAnswers = function() {
    console.log("📋 TODAS AS RESPOSTAS POSSÍVEIS:", CD.answers);
    return CD.answers;
}

// NOVA FUNÇÃO: Força nova partida via console
window.newGame = function() {
    startNewGame();
    return "🎮 Nova partida iniciada!";
}

// NOVA FUNÇÃO: Mostra status da partida atual
window.gameStatus = function() {
    console.log("=== STATUS DA PARTIDA ===");
    console.log("Personagem atual:", CD.getCurrentGameCharacter());
    console.log("Partida ativa:", CD.hasActiveGame());
    console.log("Tentativas:", numOfGuesses);
    console.log("Personagens já escolhidos:", alreadyChosenCharacters);
    console.log("========================");
}