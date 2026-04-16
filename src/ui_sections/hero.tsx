import { section } from "../constantes"
import { Ya } from "../ui_reusables/a"
import { Ybutton } from "../ui_reusables/button"
import { Ycontainer } from "../ui_reusables/container"
import { Ysection } from "../ui_reusables/section"
import { Ydescription, Ytitle } from "../ui_reusables/texte"

const Hero = () => {
  return (
    <Ysection id="home" className="h-screen bg-blue-50">
        <Ycontainer className="col-center text-center h-full">

            {/*Grand titre du header "Hello Word!" */}
            <Ytitle variant="header" className="space-x-4">
              {section.hero.title.map((element, i) => (
                <span key={i} className={`${i >= 1 ? "text-purple-400" : ""}`}>
                  {element}
                </span>
              ))}
            </Ytitle>

            <Ydescription>
              {section.hero.description}
            </Ydescription>

            {/*Button d'action */}
            <div className="grid grid-cols-2 gap-4">

              <Ybutton variant="primary">
                {section.hero.button.primary}
              </Ybutton>
              <Ya variant="secondary" href={section.hero.button.secondary.href}>
                {section.hero.button.secondary.link}
              </Ya>

            </div>

        </Ycontainer>
    </Ysection>
  )
}

export default Hero