function main(){
    // DOM basics : 


    // queryselector is used to call tags to js by # or .
    const gameBoard = document.querySelector("#game-board")
    console.log(gameBoard.textContent)

    // 3.3 : Tracking score
    const scoreDisplay = document.querySelector("#score")
    let score = 0
    // // .createElement: it used to create a tag inside js
    // // .classList.add: its used to add class name to newly created tags in js
    // const hole = document.createElement("div")
    // hole.classList.add("hole")
    // console.log(hole) 

    // // appendchild: we created tag with createElement and gave class-name with classList.add("class-name") 
    // // but its all in js memory and only be visible to console so To make it appear 
    // // on the page, you need to append it to the game board. This is like saying 
    // // "take this hole and put it inside the game board div."
    // gameBoard.appendChild(hole)

    // // Adding contenting to hole and showing on element and console
    // // .textcontent: it will show the existing contain instead the tag and can also add content
    // hole.textContent = "This is the first hole"
    // console.log(hole.textContent)

    // Basic - DOM:
    // Used querySelector to find an element on the page
    // Used createElement to build a new element in JavaScript
    // Used appendChild to add that element to the page


    // LOOPS: You could copy-paste your code 9 times... but that's exactly what developers try to avoid. Repetitive code is hard to maintain and easy to mess up.
    // Instead, you'll use a loop to create all 9 holes with just a few lines of code. This is what makes programming powerful—write once, repeat many times.
    
    // Now we have to create 9 new holes with help of loops and basic DOM

    for (let i=0;i<9;i++){
        const holes = document.createElement("div")
        holes.classList.add("hole")
        gameBoard.appendChild(holes)
        // how moles should work How you'll make this happen: You'll create a mole element inside each hole, 
        // position it below the hole with CSS, and use a CSS class to make it pop up when needed.
        // Think of it like a jack-in-the-box: the mole is always there, just hidden below. 
        // When you add the active class, it springs up!

        // so we create a hidden div mole in all holes
        const mole = document.createElement("div")
        mole.classList.add("mole")
        holes.appendChild(mole)

        // 3.2: Handling Clicks
        holes.addEventListener("click", () =>{
            if (holes.classList.contains("active")){
                console.log("Hit!")
                holes.classList.remove("active")
                score++
                scoreDisplay.textContent = score

            }
            else{
                console.log("Miss!")

            }
        })

    }        
    // 3.1 : using querySelectorAll and add the "active" class to it to test the mole pop-up effect.
    const hole = document.querySelectorAll(".hole")
    // hole[0].classList.add("active") -> we know the exact reason of active its the mole and now we use random to respaw in 0 to 8 holes
    function reswaper(){
        hole.forEach(h=>h.classList.remove("active")) // we are removing the active which means the mole is hidding

        // now the active will be added back (mole will respawn) and we have a random boiler plate for integer range 
        const randomIndex = Math.floor(Math.random() * hole.length)
        hole[randomIndex].classList.add("active") // mole respawed at a random hole. 

    }
    // setInterval(reswaper,1500)

    // now we need to set the timer for mole to show itself if we don't click in that period. reswaper function gets called and mole is hidden(active gets removed) and reswapped at other hole (active get added)
    const startScreen = document.querySelector("#start-screen")
    const playScreen = document.querySelector("#play-screen")
    const endScreen = document.querySelector("#end-screen")
    let moleTimer
    const timeDisplay = document.querySelector("#time")
    let timeLeft = 30
    let countdownTimer

    function countdown() {
    timeLeft--
    timeDisplay.textContent = timeLeft

    if (timeLeft === 0) {
        endGame()
    }
    }


    function startGame() {
        score = 0
        scoreDisplay.textContent = score

        startScreen.classList.add("hidden")
        endScreen.classList.add("hidden")
        playScreen.classList.remove("hidden")

        clearInterval(moleTimer)   // stop any old spawner
        moleTimer = setInterval(reswaper, 1000)
        timeLeft = 30
        timeDisplay.textContent = timeLeft
        clearInterval(countdownTimer)
        countdownTimer = setInterval(countdown, 1000)
    }

    document.querySelector("#start-btn").addEventListener("click", startGame)
    document.querySelector("#restart-btn").addEventListener("click", startGame)

    
    function endGame() {
    clearInterval(moleTimer)
    clearInterval(countdownTimer)
    hole.forEach(h => h.classList.remove("active"))

    playScreen.classList.add("hidden")
    endScreen.classList.remove("hidden")
    document.querySelector("#final-score").textContent = score
    }

    }


main()
