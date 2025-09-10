import { createGlobalStyle } from "styled-components"; // importando de {styled-componentes} para criar os estilos globais e resetar a aplicação

export const GlobalStyles = createGlobalStyle` // exportar para deixar globalmente na aplicação
    * {
    font-family: "Roboto", sans-serif;
    box-sizing: border-box;
    padding: 0;
    margin: 0;

}
`
