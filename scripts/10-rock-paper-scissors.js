let score = JSON.parse(localStorage.getItem('score')) || {
      win: 0,
      lose: 0,
      tie: 0   
    };
    updateResult();

    updateScore();

    /*if(!score){
      score = {
        win: 0,
        lose: 0,
        tie: 0
      };
    }*/

    function updateScore(){
      document.querySelector('.js-score').innerHTML = `Win: ${score.win}, Lose: ${score.lose}, Tie: ${score.tie}`;
    }

    function pickComputerChoice() {

      const randomNumber = Math.random();
      let computerChoice = '';

      if (randomNumber < 1 / 3) {
        computerChoice = 'rock';
      } 
      else if (randomNumber < 2 / 3) {
        computerChoice = 'paper';
      } 
      else {
        computerChoice = 'scissors';
      }

      return computerChoice;
    }

    function playGame(playerChoice) {

      const computerChoice = pickComputerChoice();
      let result = '';

      if (playerChoice === 'rock') {

        if (computerChoice === 'rock') {
          result = 'Tie';
        } else if (computerChoice === 'paper') {
          result = 'You Lose';
        } else {
          result = 'You Win';
        }

      } else if (playerChoice === 'paper') {

        if (computerChoice === 'rock') {
          result = 'You Win';
        } else if (computerChoice === 'paper') {
          result = 'Tie';
        } else {
          result = 'You Lose';
        }

      } else if (playerChoice === 'scissors') {

        if (computerChoice === 'rock') {
          result = 'You Lose';
        } else if (computerChoice === 'paper') {
          result = 'You Win';
        } else {
          result = 'Tie';
        }
      }

      if(result==='You Win'){
        score.win++;
      } else if(result === 'You Lose'){
        score.lose++;
      } else {
        score.tie++;
      }

      localStorage.setItem('score', JSON.stringify(score));
      

      updateScore();

      document.querySelector('.js-result').innerHTML= result;
     
      document.querySelector('.js-choice').innerHTML=`You chose <img src="../images/${playerChoice}-emoji.png" class="move-icon">. Computer chose <img src="../images/${computerChoice}-emoji.png" class="move-icon">.`;

      //alert(`You chose ${playerChoice}. Computer chose ${computerChoice}. ${result}.\nWin: ${score.win}, Lose: ${score.lose}, Tie: ${score.tie}`);
    }