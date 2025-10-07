import waveBlue from "./assets/wave_blue.png"
import wavePink from "./assets/wave_pink.png"

interface RoadItemInterface {
    num: number;
    phase: string;
    name: string;
    description: string;
    other: string;
    image: string;
}

function Roadmap() {
    return (
        <div className={"flex flex-col justify-center items-center gap-6 p-20"}>
            <p className={"text-4xl p-6"}>Roadmap</p>
            <div className={"flex flex-col gap-6"}>
                <RoadItem
                    num={1}
                    phase={"Phase 1 - completed"}
                    name={"Spring 2022 - pre launch"}
                    description={"Website 1.2\nDiscord community promotion\nMINTING WAVE NFTs"}
                    other={"WAVE NFTs will be 100% pre-minted and launched as an OpenOcean collection"}
                    image={wavePink}
                />
                <div className={"bg-[#8DFD1B] h-10 w-0.5 self-center m-10"}/>
                <RoadItem
                    num={2}
                    phase={"Phase 2"}
                    name={"Summer 2022 - GROWTH"}
                    description={"Hiring for 10 positions in\nPartnerships with main Metaverse players\nPartnerships with WEB 2.0 music destribution channels"}
                    other={"Onboarding 100 new artists\nMETA Record Labels is holding the first screening of aspiring artists from the list of WAVE NFT holders"}
                    image={waveBlue}
                />
                <div className={"bg-[#8DFD1B] h-10 w-0.5 self-center m-10"}/>
                <RoadItem
                    num={3}
                    phase={"Phase 3"}
                    name={"Summer 2022 - YOuR new stage"}
                    description={"Onboarding new partners\nFirst live concert in Sandjar\nLive concert in Decentrafield"}
                    other={"We secured dates for out artists to peform in front of the live audience of Metaverse. Check the concert schedule in our"}
                    image={wavePink}
                />
            </div>
        </div>
    )
}

function RoadItem({num, phase, name, description, other, image}: RoadItemInterface) {
    return (
        <div className={"border-2 border-[#8DFD1B] bg-[#222222]"}>
            <div className={"border-b-2 border-[#8DFD1B] p-5 flex flex-row gap-10 items-center"}>
                <p className={"bg-[#8DFD1B] text-black w-15 h-15 p-5 text-center text-2xl"}>{num}</p>
                <div>
                    <p className={"text-[#8DFD1B]"}>{phase}</p>
                    <p className={"text-2xl"}>{name}</p>
                </div>
            </div>
            <div className={"flex flex-row justify-around p-5"}>
                <div className={"w-1/2 leading-8"}>
                    <p className={"whitespace-pre-line"}>{description}</p>
                    <p className={"whitespace-pre-line"}>{other}</p>
                </div>
                <img src={image} alt={""}/>
            </div>
        </div>
    )
}

export default Roadmap