import PropTypes from "prop-types" // instalar a biblioteca prop-types

import { Button } from "./styles"



// Criando esse componente para ser usado em outra pagina
// Quando coloca as chaves{} dentro do parâmentro onde recebe informação e porque vai pegar uma informação mais exata
// {children} para pegar o que esta chegando em {button} em {home/index}
// {...} esses tres pontos se chama {spread operator} para pegar todo o resto e depois se da um nome para essa variável ex: {...props}
// colocar dentro de {button} a variável {...props} que dai tudo que chegar no componente {button} em { home } vai chegar aqui também
// {Typescript} é javascript com tipagem
function DefaultButton({ children, theme, ...props}) {

    
    return(
        <Button {...props} theme={theme}>{children}</Button>
    )
}

DefaultButton.prototypes = { // validação de prop-types a respeito do que chega na função
    
    children: PropTypes.node.isRequired, // validação para dizer que é obrigatório
    theme: PropTypes.string
}






export default DefaultButton  // exportando para {styles} em {componentes/button}