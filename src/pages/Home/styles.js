// Criar uma pasta dentro de {src} chamada {styles.js}
// Instalar a extensão styled para {VSCODE}
// Primeiro paaso é importar o {styled-components}
// Criar componentes ex: { const Title = styled.h2``} 
// Exportar o componente { const Title = styled.h2``}  
// Para ser importado dentro de um outro componente


import styled from "styled-components"; //importação do styled








export const Container = styled.div` // criar e exportar componente para pasta {index.jsx}
   background-color: #181f36;
   display: flex;
   flex-direction: column;
   align-items: center;
   justify-content: space-evenly; // espaçamento entre os itens
   padding: 20px;
   height: 100vh;
` 




export const Form = styled.form` // criar e exportar componente para pasta {index.jsx}
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    max-width: 500px; // já pensando em resposividade, o maximo de largura que pode chegar

`

export const Title = styled.h2` // criar e exportar componente para pasta {index.jsx}
   color: #ffffff;
   text-align: center;
   font-size: 38px;
   font-style: normal;
   font-weight: 600;
`

export const ContainerInputs = styled.div` // criar e exportar componente para pasta {index.jsx}
    display: flex;
    gap: 20px;
`

export const Input = styled.input` // criar e exportar componente para pasta {index.jsx}
    border-radius: 10px;
    border: 1px solid #d2dae2;
    background-color: #ffffff;
    padding: 12px 20px;
    width: 100%; // já pensando em resposividade, o maximo de largura que pode chegar
    outline: none;
`

export const InputLabel = styled.label` // criar e exportar componente para pasta {index.jsx}
    color: #ffffff;
    font-size: 12px;
    font-weight: 500;

span {
    color: #ef4f45;
    font-weight: bold;
}
`


