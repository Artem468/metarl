import waveImg from "./assets/wave_nft.png"

function WaveNft() {
    return (
        <div className={"flex flex-col p-12 md:flex-row justify-around items-center"}>
            <div className={"w-full flex flex-col justify-around gap-2 md:w-1/2"}>
                <p className={"text-white pl-16 text-3xl"}>WAVE NFT</p>
                <p className={"text-[#A8A8A8] pl-16 text-3xl"}>COLLECTION of 777</p>
                <img className={"w-1/2"} src={waveImg} alt={""}/>
            </div>
            <div className={"w-full flex flex-col gap-6 md:w-1/2"}>
                <p className={"text-[#8DFD1B] border-l-2 border-[#8DFD1B] p-2"}>META WAVE NFT is your pass to Meta Record Label ecosystem. It is your access to our industry experts, established artists, and partners.</p>
                <p className={"text-white"}>Hac habitasse platea dictumst vestibulum rhoncus est. Sit amet dictum sit amet justo. Tortor aliquam nulla facilisi cras.</p>
                <p className={"text-white"}>Maecenas ultricies mi eget mauris pharetra. Sit amet consectetur adipiscing elit ut aliquam purus. Porta nibh venenatis cras sed felis. Aenean vel elit scelerisque mauris pellentesque pulvinar. Et malesuada fames ac turpis egestas sed tempus. Enim sit amet venenatis urna cursus eget.</p>
                <p className={"text-white"}>Maecenas ultricies mi eget mauris pharetra et ultrices. A condimentum vitae sapien pellentesque habitant morbi.</p>
                <button className={"text-white border-2 border-[#8DFD1B] p-2 w-full md:w-1/3"}>Get one on OpenSea</button>
            </div>
        </div>
    )
}

export default WaveNft
