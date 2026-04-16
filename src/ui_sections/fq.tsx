import { section } from "../constantes"
import { Ya } from "../ui_reusables/a"
import { Ycard } from "../ui_reusables/card"
import { Ycontainer } from "../ui_reusables/container"
import { Ysection } from "../ui_reusables/section"
import { Ytitle, Ytitle_sm } from "../ui_reusables/texte"

export const FQ = () => {
    return (
        <Ysection id="fq" className="min-h-screen bg-green-400">
            <Ycontainer className="space-y-10">

                {/*Titre de la section */}
                <div className="col-center">
                    <Ytitle_sm>
                        {section.fq.title_sm}
                    </Ytitle_sm>
                    <Ytitle variant="main">
                        {section.fq.title}
                    </Ytitle>
                </div>

                {/*Card contenant les information du tableau cards de fq dans le fichier constantes.ts */}
                <div className="grid grid-cols-2 gap-4">
                    {section.fq.cards.map((qst, i) => (

                        <Ycard key={i} className="w-full p-4">
                                <h4 className="font-semibold text-xl">{qst.question}</h4>
                                <hr className="text-slate-500/25"/>
                                <p className="text-md">{qst.response}</p>
                        </Ycard>

                    ))}
                </div>

                {/*Ressemble a un bouton main c'est un lien */}
                <Ya variant="primary" href={section.fq.button.href}>
                    {section.fq.button.label}
                </Ya>

            </Ycontainer>
        </Ysection>
    )
}