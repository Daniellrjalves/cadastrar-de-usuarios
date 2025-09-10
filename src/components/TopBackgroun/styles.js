import styled from "styled-components";




export const Background = styled.div` // criar e exportar componente para pasta {index.jsx}
    background: linear-gradient(to right, #fe7e5d, #7f3841);
    height: 30vh;
    width: 90vw; // já pensando em resposividade
    max-width: 800px; // já pensando em resposividade, o maximo de largura que pode chegar
    border-radius: 30px;
    display: flex;
    align-items: center;
    justify-content: center;

img {
    max-width: 100%; // já pensando em resposividade, o maximo de largura que pode chegar
    max-height: 100%; // já pensando em resposividade, o maximo de largura que pode chegar
}
`