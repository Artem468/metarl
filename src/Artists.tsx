import mark from "./assets/mark.png"
import pete from "./assets/pete.png"
import daniela from "./assets/daniela.png"
import roman from "./assets/roman.png"
import tonya from "./assets/tonya.png"
import ivor from "./assets/ivor.png"
import somae from "./assets/somae.png"

function Artists() {
    return (
        <div className={"flex flex-wrap flex-row gap-10 p-10"}>
            <Artist name={"Mark Popson"} img={mark}/>
            <Artist name={"Pete Bentz"} img={pete}/>
            <Artist name={"Daniela Youth"} img={daniela}/>
            <Artist name={"Roman Gore"} img={roman}/>
            <Artist name={"Tonya"} img={tonya}/>
            <Artist name={"Ivor"} img={ivor}/>
            <Artist name={"Somae Petit"} img={somae}/>
        </div>
    )
}

function Artist({name, img}: {name: string, img: string}) {
    return (
        <div className={"flex flex-col justify-center items-center gap-4"}>
            <img className={"w-full"} src={img} alt={""}/>
            <p className={"text-white"}>{name}</p>
        </div>
    )
}

export default Artists;