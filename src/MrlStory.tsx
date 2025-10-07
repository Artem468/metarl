import story from "./assets/story.png"

function MrlStory() {
    return (
        <div className={"flex flex-col items-center"}>
            <p className={"text-white text-4xl"}>MRL. <span className={"text-[#A8A8A8]"}>the story.</span></p>
            <div className={"flex flex-row justify-center p-10"}>
                <div className={"flex flex-col w-1/3"}>
                    <button className={"p-5 bg-[#222222] text-[#8DFD1B]"}>Our founders</button>
                    <button className={"p-5"}>Partners</button>
                    <button className={"p-5"}>The future</button>
                </div>
                <div className={"flex flex-col bg-[#222222] p-10 gap-6 md:flex-row"}>
                    <div className={"w-1/2 min-w-max"}>
                        <img src={story} alt={""}/>
                    </div>
                    <div className={"flex flex-col"}>
                        <p className={"border-l-2 border-[#8DFD1B] text-[#8DFD1B] p-2"}>META record label was founded by Shaky Lake and Baky Hike in 2020 business accelerator.</p>
                        <p className={"p-2"}>Hac habitasse platea dictumst vestibulum rhoncus est. Sit amet dictum sit amet justo. Tortor aliquam nulla facilisi cras.</p>
                        <p className={"p-2"}>Maecenas ultricies mi eget mauris pharetra. Sit amet consectetur adipiscing elit ut aliquam purus. Porta nibh venenatis cras sed felis. Aenean vel elit scelerisque mauris pellentesque pulvinar. Et malesuada fames ac turpis egestas sed tempus. Enim sit amet venenatis urna cursus eget.</p>
                        <p className={"p-2"}>Maecenas ultricies mi eget mauris pharetra et ultrices. A condimentum vitae sapien pellentesque habitant morbi.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MrlStory;