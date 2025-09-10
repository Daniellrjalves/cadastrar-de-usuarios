//NO JXS PODEMOS MISTURAR {HTML} COM {CSS}

// componente {react} sempre com letra maíuscula
// componente é uma {função}, pode ser {função arrow} ou {função tradicional}
// antes do {return} vou escrever códigos {javascript}
// dentro do (return) vou escrever códigos {html}, e dentro do {html} eu posso jogar códigos {javascript} mas para isso devo colocar as chaves ( {} )
// dentro das {chaves{}} é código {javascript} e posso fazer todo tipo de ação
// dentro das {chaves{}} posso colocar variável
// {componente} dentro de {return} sempre vai ter um {pai}, uma {div} ou {fragment <>} que envolva/abraçe todo o código
// todo projeto {react} é com {funções} mas antigamente eram criados com {Classes}
// <h1 style={{color: "blue", fontSize: 60}}>Olá Daniel</h1> - Forma de criar css aqui no index.jsx
// toda vez que vou usar um {hook} preciso importar la de dentro do {react} aqui pra dentro do {index.jsx}
// importando {api} de servives

import { useRef } from "react"
import { useNavigate } from "react-router-dom" // importar e usar para navegação
import api from "../../services/api" // importando a api de services/api 
import { Title, Container, Form, ContainerInputs, Input, InputLabel } from "./styles" //importando componente da pasta {styles.js} para ser usado dentro de {return} como {compenentes}
import Button from "../../components/Button" // importando de {componentes/Button}
import TopBackground from "../../components/TopBackgroun"





//{fUNÇÃO PARA CAPTAR O QUE FOI DIGITAADO NOS INPUTS}
function Home() { 
  const inputName = useRef() // variável com a ferramenta {useRef} para pegar o que foi digitado no input
  const inputAge = useRef()
  const inputEmail = useRef()


  //Navegação
  const navigate = useNavigate() //função para navegação


  //{FUNÇÃO PARA REGISTRAR NOVO USUÁRIO}
  // requisição externas onde busca informações em servidores externos usamos funções assíncronas {await -> como se tivesse falando para esperar}
  // colocar o {async} antes da {função} e {await} dentro da função logo depois da variável
  // a função criada é basicamente uma chamada a {api}
  // uma boa prática é ..... quando o servidor responde alguma coisa devemos guardar a função dentro de uma variável
  async function registerNewUser() { // função para captar o nome digitado no input
    await api.post("/usuarios", {  // acessar o servidor em /usuarios usando {axios}, é nesse formato de estrutura
      email: inputEmail.current.value,
      age: parseInt(inputAge.current.value), // {parseInt()} transforma o numero em um {Int} -> inteiro
      name: inputName.current.value
    })
    navigate("/Lista-de-usuarios")
  }
  

  return (
    
      <Container> {/* componente criado dentro de {styles.js} e importado para ser usado aqui no {return} */}
       
        <TopBackground/>
        <Form>
          <Title>Cadastrar Usuário</Title> {/* componente criado dentro de {styles.js} e importado para ser usado aqui no {return} */}

          <ContainerInputs>

              <div>
                <InputLabel>
                  Nome<span> *</span>
                </InputLabel>
                <Input type="texxt" placeholder="Nome do usuário" ref={inputName}/> {/* dentro de {raf} aqui no input coloco o nome da variável que guardei o {useRef()} para referenciar o {useRef} */}
              </div>

              <div>
                <InputLabel>
                  Idade<span> *</span>
                </InputLabel>
                <Input type="number" placeholder="Idade do usuário" ref={inputAge}/> {/* dentro de {raf} aqui no input coloco o nome da variável que guardei o {useRef()} para referenciar o {useRef} */}
              </div>
              
            

            </ContainerInputs>

            <div style={{width: "100%"}}> {/* forma de estilizar sem criar componentes */}
                <InputLabel>
                  E-mail<span> *</span>
                </InputLabel>
                <Input type="email" placeholder="E-mail do usuário" ref={inputEmail}/> {/* dentro de {raf} aqui no input coloco o nome da variável que guardei o {useRef()} para referenciar o {useRef} */}
            </div>

            
          
                                                    {/* theme é uma variável para validação de cor do button */}
          <Button type="button" onClick={registerNewUser} theme="primary" >Cadastrar Usuário</Button> {/* {variável} criada para add usuário fica dentro de {onClick={registerNewUser}} */}

       
         </Form>

        {/* se tenho que passar um parametro dentro da função de navegação é necessario usar função anonima */}
       <Button type="button" onClick={() => navigate("/lista-de-usuarios")}>Ver Lista de Usuários</Button>



      </Container>

      
      
      
       
  )
}

export default Home // exportando para main.jsx 


