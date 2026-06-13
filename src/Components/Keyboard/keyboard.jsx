import './keyboard.css'
import { clsx } from 'clsx'

export default function Keyboard({ alphabets, handleClick, currentWord, guessedLetter, gameOver }) {
    return (
        <section className='keyboard'>
            {alphabets.split('').map(char => {
                const isGuessed = guessedLetter.includes(char)
                const isCorrect = isGuessed && currentWord.toUpperCase().includes(char)
                const isWrong = isGuessed && !currentWord.toUpperCase().includes(char)
                const className = clsx('key', {
                    correct: isCorrect,
                    wrong: isWrong
                })

                return (<button
                    key={char}
                    className={className}
                    disabled={gameOver}
                    onClick={() => handleClick(char)}>{char}</button>)
            })}
        </section>
    )
}