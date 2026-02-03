
   let gameSeq = [];
        let userSeq = [];
        let started = false;
        let level = 0;  
        let btns = ["red", "green", "yellow", "purple"];
        let h2 = document.querySelector("h2");

        document.addEventListener("keypress", startGame);
        document.addEventListener("touchstart", function() {
            if(!started) startGame();
        }, {passive: true});

        function startGame() {
            if(started == false) {
                started = true; 
                levelUp();
            }
        }

        function btnflash(btn) {
            btn.classList.add("flash");
            setTimeout(() => btn.classList.remove('flash'), 250);
        } 

        function userflash(btn) {
            btn.classList.add("userflash");
            setTimeout(() => btn.classList.remove('userflash'), 250);
        }

        function levelUp() { 
            userSeq = [];
            level++;
            h2.innerText = `Level ${level}`;  

            let randIdx = Math.floor(Math.random() * 4);
            let randColor = btns[randIdx];
            let randbtn = document.getElementById(randColor); 
            
            gameSeq.push(randColor);
            setTimeout(() => btnflash(randbtn), 500);
        }  

        function btnPress() {  
            if(!started) return;
            let btn = this;
            userflash(btn); 
            let userColor = btn.getAttribute("id");
            userSeq.push(userColor); 
            check(userSeq.length - 1);
        } 

        document.querySelectorAll(".btn").forEach(btn => {
            btn.addEventListener("click", btnPress);
        });

        function check(idx) {
            if(userSeq[idx] === gameSeq[idx]) {
                if(userSeq.length == gameSeq.length) {
                    setTimeout(levelUp, 1000);
                }
            } else {
                h2.innerHTML = `Game Over! Score: <b>${level}</b><br>Press any key to Restart`;  
                document.body.style.backgroundColor = "red";
                setTimeout(() => document.body.style.backgroundColor = "#f0f2f5", 150);
                reset();
            }
        } 

        function reset() {
            started = false; 
            gameSeq = [];
            userSeq = [];
            level = 0;
        }