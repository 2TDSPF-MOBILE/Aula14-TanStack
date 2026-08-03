import axios from "axios";

//Função assíncrona que busca os dados na api
//Esta função será utilizada pelo TanStack

export const fetchUsers = async ()=>{
    const response = await axios.get("https://6a7099f355c0ce38c32688bc.mockapi.io/users")
    return response.data //Retorna os dados em um array de users
}