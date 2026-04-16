import { section } from "../constantes"
import { Ybadge } from "../ui_reusables/badge"
import { Ybutton } from "../ui_reusables/button"
import { Ycard } from "../ui_reusables/card"
import { Ycontainer } from "../ui_reusables/container"
import { Ysection } from "../ui_reusables/section"
import { Ydescription, Ytitle, Ytitle_sm } from "../ui_reusables/texte"

const Pricing = () => {
  return (
    <Ysection id="pricing" className="h-screen">
        <Ycontainer>

          {/*Titre de la section */}
            <div className="flex flex-col mb-4">
              <Ytitle_sm>
                {section.pricing.title_sm}
              </Ytitle_sm>
              <Ytitle variant="main">
                {section.pricing.title}
              </Ytitle>
            </div>

            {/*Card contenant les information du tableau cards de pricing dans le fichier constantes.ts */}
            <div className="grid grid-cols-3 gap-10">
              {section.pricing.cards.map((card, i) => (

                <Ycard key={i} className="col-center gap-4 p-3">

                  <div className="col-center">
                    <Ytitle variant="main">
                      {card.title}
                    </Ytitle>
                    <Ybadge>
                      {card.prix}
                    </Ybadge>
                  </div>

                  <Ydescription>
                    {card.context}
                  </Ydescription>

                  <Ybutton variant="secondary" className="w-full" onClick={() => alert("Congratulation! You are our first client...")}>
                    {card.button}
                  </Ybutton>
                  
                </Ycard>

              ))}
            </div>
            
        </Ycontainer>
    </Ysection>
  )
}

export default Pricing