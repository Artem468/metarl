import artists from "./assets/artists.svg"
import guitar from "./assets/guitar.png"
import logoholder from "./assets/logoholder.png"
import team from "./assets/team.png"

import Header from "./Header.tsx";
import RecordLabel from "./RecordLabel.tsx";
import WaveNft from "./WaveNft.tsx";
import Artists from "./Artists.tsx";
import MrlStory from "./MrlStory.tsx";
import Roadmap from "./Roadmap.tsx";
import Questions from "./Questions.tsx";
import Team from "./Team.tsx";
import JoinDiscord from "./JoinDiscord.tsx";
import Footer from "./Footer.tsx";


function App() {
    return (
        <>
            <Header/>
            <RecordLabel/>
            <WaveNft/>
            <img className={"pt-6"} src={artists} alt={""}/>
            <Artists/>
            <MrlStory/>
            <img className={"pt-6"} src={guitar} alt={""}/>
            <Roadmap/>
            <img className={"pt-6"} src={logoholder} alt={""}/>
            <Questions/>
            <img className={"pt-6"} src={team} alt={""}/>
            <Team/>
            <JoinDiscord/>
            <Footer/>
        </>
    )
}

export default App
