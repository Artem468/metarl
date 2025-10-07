import shaky from "./assets/shaky_lake.png"
import baky from "./assets/baky_hike.png"
import vania from "./assets/vania_do.png"
import twitter from "./assets/twitter.svg"
import inImg from "./assets/in.svg"

interface TeamItemInterface {
    image: string;
    name: string;
    role: string;
    description: string;
}

function Team() {
    return (
        <div className={"flex flex-row justify-evenly flex-wrap pt-20"}>
            <TeamItem image={shaky} name={"Shaky Lake"} role={"Founder"} description={"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt"}/>
            <TeamItem image={baky} name={"Baky Hike"} role={"Co-founder"} description={"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt"}/>
            <TeamItem image={vania} name={"Vania Do"} role={"Producer"} description={"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt"}/>
        </div>
    )
}

function TeamItem({image, name, role, description}: TeamItemInterface) {
    return (
        <div className={"flex flex-col gap-4 items-center justify-center w-1/3"}>
            <img src={image} alt={""}/>
            <p>{name}</p>
            <p className={"text-[#8DFD1B]"}>{role}</p>
            <div className={"flex flex-row gap-2"}>
                <img className={"bg-white p-2"} src={twitter} alt={""}/>
                <img className={"bg-white p-2"} src={inImg} alt={""}/>
            </div>
            <p className={"w-1/2 text-center"}>{description}</p>
        </div>
    )
}

export default Team;