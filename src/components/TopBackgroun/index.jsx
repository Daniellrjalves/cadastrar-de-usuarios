
import UsersImage from "../../assets/users.png" // importando a imagem de {assets} para ser usado dentro do {return}
import { Background } from "./styles"


function TopBackground() {


    return(

         <Background>
             <img src={UsersImage} alt="imagem-usuarios"/> {/* modelo de como usar uma imagem, que foi importada de {assets} */}
        </Background>

    )
}

export default TopBackground