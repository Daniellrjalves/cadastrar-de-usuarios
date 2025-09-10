// importando ferramenta da biblioteca {react-router-dom}
// sitemas ou estruturas com {array}
// {path} é o endereço que vai ficar ali em cima no navegador
// {path: "/"} significa a raiz. Como se fosse a tela de {home}
// { element: <Home/>} elemento a ser chamado pela rota em formato de componentes

import { createBrowserRouter } from "react-router-dom"; // importando ferramenta de {react-router-dom}
import Home from "./pages/Home"; // importado de {pages/home} para ser usado aqui
import ListUsers from "./pages/ListUsers";




// Criação de componentes e Sistemas de rotas
// Exportação de router para {main.jsx}

const router = createBrowserRouter([

    {// rotas da primeira página
        path: "/", // raiz do projeto
        element: <Home/> //elemento que vou chamar 
    },
    {// rota da segunda página
        path: "/Lista-de-usuarios",
        element: <ListUsers/>

    }
])

export default router  // Exportação de router para {main.jsx}

