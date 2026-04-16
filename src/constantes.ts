export const info = {
    logo: "Market", 
}

export const navigation = {
    nav_items: [
        {item: "Home", href: "#home"}, 
        {item: "Pricing", href: "#pricing"}, 
        {item: "FQ", href: "#fq"}, 
        {item: "Contact", href: "#contact"}
    ], 
    button: "Let's talking"
}

// J'ai regrouper tout les textes dans cet objet section


export const section = {

    hero: {
        title: ["Hello", "world", "!"], 
        description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. A eum saepe beatae maxime accusamus aliquid illum laborum! Fugit eum a molestiae fugiat corrupti magnam inventore voluptas at, explicabo earum! Id?", 
        button: {
            primary: "Let's build your website now", 
            secondary: {link:"Voir nos services", href: "#pricing"}
        }
    },

    //-----------------------------------------------------------------------------

    pricing: {
        title_sm: "Nos services", 
        title: "Choose and show we your wants project or methode", 
        cards: [
            {
                title: "Static page", 
                prix: "50 Dollar", 
                context: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. A eum saepe beatae maxime accusamus aliquid illum laborum! Fugit eum a molestiae fugiat corrupti magnam inventore voluptas at, explicabo earum! Id?", 
                button: "Process to build now"
            }, 
            {
                title: "Static page", 
                prix: "50 Dollar", 
                context: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. A eum saepe beatae maxime accusamus aliquid illum laborum! Fugit eum a molestiae fugiat corrupti magnam inventore voluptas at, explicabo earum! Id?", 
                button: "Process to build now"
            }, 
            {
                title: "Static page", 
                prix: "50 Dollar", 
                context: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. A eum saepe beatae maxime accusamus aliquid illum laborum! Fugit eum a molestiae fugiat corrupti magnam inventore voluptas at, explicabo earum! Id?", 
                button: "Process to build now"
            }
        ]
    }, 

    //---------------------------------------------------------------------------------

    fq: {
        title_sm: "Section FQ", 
        title: "Do you have questions ?", 
        cards: [
            {
                question: "How run build in Network ?", 
                response: "I don't no guy! Let me and let's search on ChatGPT."
            }, 
            {
                question: "How run build in Network ?", 
                response: "I don't no guy! Let me and let's search on ChatGPT."
            }, 
            {
                question: "How run build in Network ?", 
                response: "I don't no guy! Let me and let's search on ChatGPT."
            }, 
            {
                question: "How run build in Network ?", 
                response: "I don't no guy! Let me and let's search on ChatGPT."
            }
        ], 
        button: {label:"Do you have other questions ?", href: "#contact"}
    }, 

    //----------------------------------------------------------------------------------
    
    contact: {
        title_sm: "Contact", 
        title: "You are ready for build, inboxed we", 
        infos: {
            texte: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. A eum saepe beatae maxime accusamus aliquid illum laborum!", 
            talk: [
                {
                    title: "Tel number", 
                    content: "+26138327650"
                }, 
                {
                    title: "Email", 
                    content: "yumarundev@gmail.com"
                }
            ]
        }, 
        formulaire: {
            mail: "E-mail", 
            nom: "Name", 
            label: "Take your message", 
            button: "Send"
        }
    }
}