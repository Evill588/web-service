import { section } from "../constantes"
import { Ybutton } from "../ui_reusables/button"
import { Ycard } from "../ui_reusables/card"
import { Ycontainer } from "../ui_reusables/container"
import { Yinput } from "../ui_reusables/input"
import { Ysection } from "../ui_reusables/section"
import { Ytitle, Ytitle_sm } from "../ui_reusables/texte"

export const Contact = () => {
    return (
        <Ysection id="contact" className="h-screen">
            <Ycontainer className="space-y-6">

                {/*Titre de la section */}
                <div className="col-center">
                    <Ytitle_sm>
                        {section.contact.title_sm}
                    </Ytitle_sm>
                    <Ytitle variant="main">
                        {section.contact.title}
                    </Ytitle>
                </div>

                <div className="grid grid-cols-2 gap-x-10">
                    <div className="space-y-10">

                        <h4 className="text-xl font-semibold">
                            {section.contact.infos.texte}
                        </h4>

                        {/*Card contenant les information du tableau talk de contact dans le fichier constantes.ts */}
                        <div className="col-center gap-6">
                            {section.contact.infos.talk.map((item, i) => (
                                <Ycard key={i} className="p-4 w-full">
                                    <h5 className="font-bold">
                                        {item.title}
                                    </h5>
                                    <hr className="opacity-50" />
                                    <p className="text-slate-500">
                                        {item.content}
                                    </p>
                                </Ycard>
                            ))}
                        </div>

                    </div>

                    {/*Partie Droite Formulair */}
                    <div>
                        <form className="space-y-4">

                          <Yinput placeholder={section.contact.formulaire.nom}/>

                          <Yinput placeholder={section.contact.formulaire.mail} type="email"/>

                            <textarea placeholder={section.contact.formulaire.label}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-400 min-h-30"
                            />

                            <Ybutton className="w-full" variant="primary">
                                {section.contact.formulaire.button}
                            </Ybutton>

                        </form>
                    </div>
                </div>
            </Ycontainer>
        </Ysection>
    )
}