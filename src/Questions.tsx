import wavePink from "./assets/wave_pink.png"

function Questions() {
    return (
        <div className={"flex flex-row p-32"}>
            <div className={"flex flex-col justify-around text-5xl w-1/2"}>
                <p className={"text-white"}>Frequently <span className={"text-[#A8A8A8]"}>asked</span> questions</p>
                <img className={"w-2/3"} src={wavePink} alt={""}/>
            </div>
            <div className={"flex flex-col bg-[#222222] p-6 w-1/2 gap-10"}>
                <div className={"flex flex-col gap-6"}>
                    <p>How can I get into Meta RL?</p>
                    <p className={"text-[#C4C4C4]"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros
                        elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo
                        diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut
                        sem vitae risus tristique posuere.</p>
                </div>
                <div className={"flex flex-col gap-6"}>
                    <p>When is the NFT launch?</p>
                    <p className={"text-[#C4C4C4]"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros
                        elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo
                        diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut
                        sem vitae risus tristique posuere.</p>
                </div>
                <div className={"flex flex-col gap-6"}>
                    <p>Where can I get a WAVE NFT?</p>
                    <p className={"text-[#C4C4C4]"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros
                        elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo
                        diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut
                        sem vitae risus tristique posuere.</p>
                </div>
            </div>
        </div>
    )
}

export default Questions;