// para navegação para uma outra página usamos uma biblioteca {ReactRouter}
// instalação, {yarn add react-router-dom} no terminal
// toda vez que a tela for carregada o {useEffect} é chamado
// toda vez que uma determinada variável muda de valor o {useEffect} é chamado

import api from "../../services/api"
import { useEffect, useState } from "react"
import Button from "../../components/Button"
import TopBackground from "../../components/TopBackgroun"
import { AvatarUser, CardUsers, Container, ContainersUsers, Title, TrashIcon } from "./styles"
import Trash from "../../assets/trash.svg"
import { useNavigate } from "react-router-dom"




// CRIAÇÃO DE COMPONENTES
function ListUsers() {
    const [users, setUsers] = useState([]) // uso de useState
    const navigate = useNavigate()
   


    useEffect(() => {

        async function getUsers() {
            const { data } = await api.get("/usuarios") // chamada a api
            
            setUsers(data)
        }

      getUsers()
    }, [])
    
    async function deleteUsers(id) { // deletando usuário
        await api.delete(`/usuarios/${id}`)

        const updatedUsers = users.filter( user => user.id !== id)

        setUsers(updatedUsers)
    }





    return(

        <Container>
            <TopBackground/>
            <Title>Lista de Usuários</Title>


            <ContainersUsers>

            {users.map( (user) => (/* colocar array na tela */

            <CardUsers key={user.id}>
                <AvatarUser src={`https://avatar.iran.liara.run/public?username=${user.id}`} /> {/* usando api externa e trazendo imagens aleatórias */}
                <div >
                    <h3>{user.name}</h3>
                    <p>{user.age}</p>
                    <p>{user.email}</p>
                    
                </div>
            <TrashIcon src={Trash} alt="icone-lixoc" onClick={() => deleteUsers(user.id)}/>
            </CardUsers>
            
            ))}

            </ContainersUsers>

            <Button type="button" onClick={() => navigate("/")}>Voltar</Button> {/* usando de components/Button */}
        </Container>

    )
}

export default ListUsers // exportando de {listUsers} para {components/button}


