// usar a biblioteca {axios} para conectar {api}, sempre parar o terminal para poder usar e instalar uma nova biblioteca

import axios from "axios"; // importar a biblioteca para fazer conexão com a api 


const api = axios.create({ // criar variável para colocar as configurações da biblioteca
    baseURL: "http://localhost:3000" // endereço do meu servidor onde o servidor está rodando
})

export default api // exportando api para Home/index.jsx como default pq é apenas um item 