export default function WinMessage ({moves}) {
    return (
        <div className="win-message">
            <h2>Congratulations !</h2>
            <p> You completed the games in {moves} moves!</p>
        </div>
    )
}