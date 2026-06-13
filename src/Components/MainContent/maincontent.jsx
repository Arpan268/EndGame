import React from 'react'
import { languages } from "../../assets/languages.js"
import Languages from "../Languages/languages";
import Status from "../Status/status";
import WordDisplay from '../WordDisplay/worddisplay.jsx';
import Keyboard from '../Keyboard/keyboard.jsx';
import NewGame from '../NewGame/newgame.jsx';
import { getRandomWord } from '../../assets/utils.js';
import Confetti from 'react-confetti'

export default function MainContent() {
    const alphabets = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const [currentWord, setCurrentWord] = React.useState(() => getRandomWord())
    const [guessedLetter, setGuessedLetter] = React.useState([])

    const wrongGuessCount = guessedLetter.filter(letter => !currentWord.toUpperCase().includes(letter)).length
    const attemptsLeft = languages.length - wrongGuessCount
    const hasLost = wrongGuessCount >= languages.length
    const hasWon = currentWord.split('').every(letter => guessedLetter.includes(letter.toUpperCase()))
    const gameOver = hasLost || hasWon

    function addGuessedLetter(letter) {
        if (!gameOver) {
            setGuessedLetter(prev =>
                prev.includes(letter) ? prev : [...prev, letter])
        }
    }

    function resetGame() {
        setCurrentWord(getRandomWord())
        setGuessedLetter([])
    }

    return (
        <main>
            {
                hasWon && <Confetti
                    recycle={false}
                    numberOfPieces={1000} />
            }
            <Status
                hasWon={hasWon}
                hasLost={hasLost}
                languages={languages}
                wrongGuessCount={wrongGuessCount} />

            <Languages
                languages={languages}
                wrongGuessCount={wrongGuessCount}
                attemptsLeft={attemptsLeft} />

            <WordDisplay
                currentWord={currentWord}
                guessedLetter={guessedLetter}
                hasLost={hasLost} />

            <Keyboard alphabets={alphabets}
                handleClick={addGuessedLetter}
                currentWord={currentWord}
                guessedLetter={guessedLetter}
                gameOver={gameOver}
            />

            {gameOver && <NewGame resetGame={resetGame} />}
        </main>
    )
}