import logo from "./assets/logo.svg"
import twitter from "./assets/twitter.svg"
import discord from "./assets/discord.svg"
import youtube from "./assets/youtube.svg"
import telegram from "./assets/telegram.svg"


function Footer() {
    return (
        <div className={"bg-[#42006A] flex flex-row p-10 text-white justify-around flex-wrap"}>
            <div className={"flex flex-col gap-6"}>
                <img src={logo} alt={""}/>
                <p>2022 All rights reserved</p>
            </div>
            <div className={"flex flex-col gap-4"}>
                <a>Wave NFTs</a>
                <a>Stories</a>
                <a>Contact</a>
            </div>
            <div className={"flex flex-col gap-4"}>
                <a>Licencing</a>
                <a>Style Guide</a>
                <a>Changelog</a>
            </div>
            <div className={"flex flex-col gap-4"}>
                <p>Powered by Webflow</p>
                <p>Developed by Anastasiia G.</p>
            </div>
            <div className={"flex flex-row gap-4 w-1/3"}>
                <img className={"bg-white p-2 w-10 h-10"} src={twitter} alt={""}/>
                <img className={"bg-white p-2 w-10 h-10"} src={discord} alt={""}/>
                <img className={"bg-white p-2 w-10 h-10"} src={youtube} alt={""}/>
                <img className={"bg-white p-2 w-10 h-10"} src={telegram  } alt={""}/>
            </div>
        </div>
    )
}

export default Footer