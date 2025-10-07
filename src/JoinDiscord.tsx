import wavePink from "./assets/wave_pink.png"
import discord from "./assets/discord.svg"

function JoinDiscord() {
    return (
        <div className={"flex flex-row justify-around items-center pt-44 pb-44"}>
            <div className={"flex flex-col gap-5 w-1/3"}>
                <p className={"text-5xl"}>Join our <span className={"text-[#8DFD1B]"}>discord</span></p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.</p>
                <button className={"flex flex-row bg-[#8DFD1B] text-black justify-center items-center p-2 gap-4 w-1/2"}>
                    <img src={discord} alt={""}/>
                    Join Discord
                </button>
            </div>
            <img className={"w-1/3"} src={wavePink} alt={""}/>
        </div>
    )
}

export default JoinDiscord;