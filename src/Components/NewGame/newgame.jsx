import './newgame.css'

export default function NewGame({ resetGame }) {
    return (
        <section className='newgame-container'>
            <button className="new-game" onClick={resetGame}>
                New Game
            </button>
        </section>
    )
}