import ChallengeCard from './components/ChallengeCard.jsx';
import Player from './components/Player.jsx';

function App() {
  return (
    <>
      <Player />
      <div id="challenges">
        <ChallengeCard title="Easy" targetTime={1} />
        <ChallengeCard title="Not easy" targetTime={5} />
        <ChallengeCard title="Getting tough" targetTime={10} />
        <ChallengeCard title="Pros only" targetTime={15} />
      </div>
    </>
  );
}

export default App;
