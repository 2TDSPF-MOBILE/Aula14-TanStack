import { View, Text, FlatList, ActivityIndicator, StyleSheet, Button, Image } from "react-native";
import { useMutation, useQuery } from "@tanstack/react-query" //Hook para fazer queries
import { fetchUsers, createUser } from "./api/users";


export default function App() {
    //useQuery é o hook principal do TanStack
    //queryKey: Chave única para identificar essa query
    //queryFn: Função que executa a requisição
    const { data, isLoading, isError, error, isFetching, refetch } = useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers
    })

    //Mutation para criar um novo usuário
    const mutation = useMutation({
        mutationFn: createUser,
        onSuccess: () => {
            //Atualizar a lista de usuário
            refetch();
        }
    });

    //Dados de exemplo para enviar
    const newUser = {
        name: "Fernando",
        id: 100,
        createdAt: null,
        avatar: null
    }

    //Exibe indicador de carregamento
    if (isLoading) {
        return <ActivityIndicator size="large" color="red"/>
    }

    //Exibe mensagem de error se houve falha na requisição
    if (isError) {
        return (
            <View>
                <Text>Error ao buscar dados:{error.message}</Text>
            </View>
        )
    }

    //Se deu tudo certo, renderiza os dados na FlatList
    return (
        <>
            <FlatList
                data={data}//Array de usuários
                keyExtractor={(item) => item.id.toString()}
                refreshing={isFetching} //Mostrar o spinner durante o refetch
                onRefresh={refetch}//Chamada automática do refect ao puxar
                renderItem={({ item }) => (
                    <View>
                        <Text>{item.name} - {item.id}</Text>
                        <Image 
                            style={{width:100,height:100}}
                            source={{uri:item.avatar}}
                        />
                        
                    </View>
                )
                }
            />

            <Button 
                title="Enviar Dados" 
                onPress={()=>mutation.mutate(newUser)}
                disabled={mutation.isPending}
            />
        </>

    )

}