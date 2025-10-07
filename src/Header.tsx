import logo from "./assets/logo.svg"
import twitter from "./assets/twitter.svg"
import discord from "./assets/discord.svg"
import youtube from "./assets/youtube.svg"
import telegram from "./assets/telegram.svg"


function Header() {
    return (
        <div className="flex justify-around p-12 flex-col gap-5 items-center lg:flex-row">
            <div className="flex row gap-7 items-center flex-wrap justify-center">
                <img className={"w-full md:w-auto"} src={logo} alt={""}/>
                <p className="text-white">Wave NFTs</p>
                <p className="text-white">Stories</p>
                <p className="text-white">Contact</p>
            </div>
            <div className="flex row gap-4">
                <img className="bg-white p-1" src={twitter} alt={""}/>
                <img className="bg-white p-1" src={discord} alt={""}/>
                <img className="bg-white p-1" src={youtube} alt={""}/>
                <img className="bg-white p-1" src={telegram} alt={""}/>
            </div>
        </div>
    )
}

export default Header
