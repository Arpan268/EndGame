import './worddisplay.css'

export default function WordDisplay({ currentWord, guessedLetter, hasLost }) {

    return (
        <section className='word-display'>
            {currentWord.split('').map((char, index) => {
                const isGuessed = guessedLetter.includes(char.toUpperCase())
                const shouldReveal = isGuessed || hasLost

                const letterClass = `letter ${hasLost && !isGuessed ? 'missed-letter' : ''}`

                return (<span
                    key={index}
                    className={letterClass}>{shouldReveal && char.toUpperCase()}
                </span>)
            })}
        </section>
    )
}