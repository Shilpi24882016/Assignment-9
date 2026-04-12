import Player from "./components/Player1";

function App(title) {
  return (
    <>
      <h1>State Mastery Dashboard</h1>

      <div>
        <h3>Player 1 Score</h3>
        <Player className= {title} />
      </div>

      <div>
        <h3>Player 2 Score</h3>
        <Player />
      </div>
    </>
  );
}

export default App