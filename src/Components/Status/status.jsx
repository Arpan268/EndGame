import './status.css'
import { clsx } from 'clsx'

export default function Status({ hasWon, hasLost, languages, wrongGuessCount }) {
    const className = clsx('status-container', {
        statusWon: hasWon,
        statusLost: hasLost,
        farewell: !hasWon && !hasLost && wrongGuessCount > 0
    })

    let farewellmsg = ''
    if (wrongGuessCount > 0) {
        const lostLang = languages.slice(0, wrongGuessCount).map(item => { return item.name }).join(', ')
        farewellmsg = `Farewell: ${lostLang}`
    }

    const status = hasWon ? { announce: 'You win!', message: 'Well done!' } : hasLost ? { announce: 'Game Over!', message: 'Try again!' } : { announce: farewellmsg, message: '' }
    return (
        <section className={className}>
            {(hasWon || hasLost) ? (
                <h3>{status.announce}</h3>
            ) : (
                <p>{status.announce}</p>
            )}
            {status.message && <h4>{status.message}</h4>}
        </section>
    )
}