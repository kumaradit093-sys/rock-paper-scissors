import React, { useState } from "react";

function RPS() {
    const [userChoice, setUserChoice] = useState("");
    const [computerChoice, setComputerChoice] = useState("");
    const [result, setResult] = useState("");
    const [score, setScore] = useState({ user: 0, computer: 0 });
    const [numberOfGames, setNumberOfGames] = useState(0);

    const choices = ["🪨", "📃", "✂️"];

    const handleUserChoice = (choice) => {
        let userEmoji = "";

        if (choice === "rock") userEmoji = "🪨";
        else if (choice === "paper") userEmoji = "📃";
        else if (choice === "scissors") userEmoji = "✂️";

        setUserChoice(userEmoji);
        generateComputerChoice(userEmoji);
    };

    const generateComputerChoice = (userEmoji) => {
        const randomIndex = Math.floor(Math.random() * choices.length);
        const computer = choices[randomIndex];

        setComputerChoice(computer);
        determineWinner(userEmoji, computer);
    };

    const determineWinner = (user, computer) => {
        if (user === computer) {
            setResult("It's a tie!");
            setNumberOfGames((prevGames) => prevGames + 1);
        } else if (
            (user === "🪨" && computer === "✂️") ||
            (user === "📃" && computer === "🪨") ||
            (user === "✂️" && computer === "📃")
        ) {
            setResult("You win!");
            setScore((prevScore) => ({ ...prevScore, user: prevScore.user + 1 }));
            setNumberOfGames((prevGames) => prevGames + 1);
        } else {
            setResult("Computer wins!");
            setScore((prevScore) => ({ ...prevScore, computer: prevScore.computer + 1 }));
            setNumberOfGames((prevGames) => prevGames + 1);
        }
    };
    const Reset = () => {
        setUserChoice("");
        setComputerChoice("");
        setResult("");
        setScore({ user: 0, computer: 0 });
        setNumberOfGames(0);
    };

    return (
        <div>
            <h1>Your choice: | Computer's choice:</h1>

            <h1>
                {userChoice} | {computerChoice}
            </h1>
            <h2>Score - {score.user} |  {score.computer}</h2>

            <div>
                <button onClick={() => handleUserChoice("rock")}>🪨</button>
                <button onClick={() => handleUserChoice("paper")}>📃</button>
                <button onClick={() => handleUserChoice("scissors")}>✂️</button>
            </div>

            <h2>{result}</h2>
            <h2>Number of Games: {numberOfGames}</h2>
            <button onClick={Reset}>Reset Game</button>
        </div>
    );
}

export default RPS;