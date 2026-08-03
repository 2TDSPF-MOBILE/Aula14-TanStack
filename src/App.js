import { View,Text,FlatList,ActivityIndicator,StyleSheet } from "react-native";
import {useQuery} from "@tanstack/react-query" //Hook para fazer queries
import { fetchUsers } from "./api/users";

export default function App(){
    //useQuery é o hook principal do TanStack
    //queryKey: Chave única para identificar essa query
    //queryFn: Função que executa a requisição
    const{data,isLoading,isError, error} = useQuery({
        queryKey:['users'],
        queryFn:fetchUsers
    })

    //Exibe indicador de carregamento
    if(isLoading){
        return <ActivityIndicator size="large"/>
    }

    //Exibe mensagem de error se houve falha na requisição
    if(isError){
        return(
            <View>
                <Text>Error ao buscar dados:{error.message}</Text>
            </View>
        )
    }

    //Se deu tudo certo, renderiza os dados na FlatList
    return(
        <FlatList 
            data={data}//Array de usuários
            keyExtractor={(item)=>item.id.toString()}
            renderItem={({item})=>(
                <View>
                    <Text>{item.name}</Text>
                </View>
            )
            }
        />
    )


}