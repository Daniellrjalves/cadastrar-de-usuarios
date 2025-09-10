// import App from './App.jsx' -> export por default nao presica colocar as chaves em (App) na hora de importar
// import {App, App2} from './App.jsx' -> export de vários componentes presica colocar as chaves em (App) na hora de importar {App, App2}
// import {App, App2 as Abacate} from './App.jsx' -> froma para mudar o nome do componente aqui qnd for importado usando o {as Abacate}




import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GlobalStyles } from './styles/GlobalStyles.js' // importando os estilos globais de { GlobalStyles} para poder usar na aplicação
import { RouterProvider } from 'react-router-dom' // importando de dentro de react-router-dom
import router from './routes.jsx' // importando {router} de {routes}
/* import Home from './pages/Home' // exportou no index.jsx, aqui dentro tenho que importar
import ListUsers from './pages/ListUsers/index.jsx' */



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GlobalStyles/> {/* componente de estilos globais criado */}
    <RouterProvider router={router}/> {/* usando de {routes.jsx} e preciso usar a configuração {router={}}*/}
  </StrictMode>,
)
