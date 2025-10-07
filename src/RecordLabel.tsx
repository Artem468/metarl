import mainImg from "./assets/main.png"

function RecordLabel() {
    return (
        <div className={"flex flex-col justify-around md:flex-row-reverse p-8"}>
            <img className={"w-full md:w-1/2"} src={mainImg} alt={""}/>
            <div className={"flex flex-col justify-evenly gap-10 md:w-1/3"}>
                <h2 className={"text-white text-4xl"}>META RECORD LABEl</h2>
                <p className={"text-white"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.</p>
                <button className={"bg-[#8DFD1B] p-2 w-full md:w-1/2"}>Learn more</button>
            </div>
        </div>
    )
}

export default RecordLabel
