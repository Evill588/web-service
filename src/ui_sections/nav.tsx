import { info, navigation } from "../constantes"
import { Ya } from "../ui_reusables/a"
import { Ybutton } from "../ui_reusables/button"
import { Ycontainer } from "../ui_reusables/container"

const NavBar = () => {
  return (
    <header className="w-full fixed top-0 bg-white/70 backdrop-blur-sm border-b border-gray-100">
        <Ycontainer className="py-4">
            <nav className="w-full flex-between">

                {/*Barre de Navigation du client */}
                
                <p className="font-bold text-xl">{info.logo}</p>
                <div className="flex-center gap-6">
                    {navigation.nav_items.map(link => (
                        <Ya variant="ghost" href={link.href}>
                            {link.item}
                        </Ya>
                    ))}
                </div>
                <Ybutton variant="primary">
                    {navigation.button}
                </Ybutton>

        </nav>
        </Ycontainer>
    </header>
  )
}

export default NavBar