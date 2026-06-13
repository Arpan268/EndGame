import './languages.css'

export default function Languages({ languages, wrongGuessCount, attemptsLeft }) {
    return (
        <section className='languages'>
            <div>
                {languages.map((item, index) => {
                const lang = index < wrongGuessCount ? { backgroundColor: 'black', color: 'white', name: 'X' } : { ...item }
                return (<span style={{
                    backgroundColor: lang.backgroundColor,
                    color: lang.color
                }}
                    key={item.name}
                    className='language-btn'>
                    {lang.name}
                </span>)
            })}
            </div>
            
            <p className='attempts-left'>Attempts Left: {attemptsLeft}</p>
        </section>
    )
}