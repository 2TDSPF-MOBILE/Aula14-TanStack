//Importa os componentes do TanStack Query
import { 
    QueryClient,
    QueryClientProvider as TanStackProvider
 } from "@tanstack/react-query";

 //Cria um instância do QueryClient(controla cache,etc)
 const queryClient = new QueryClient();

 //Um componente wrapper que vai envolver nossa aplicação
 //Vai permitir que qualquer filho tenha acesso o TanStack
 export default function QueryClientProvider({children}){
    return(
        <TanStackProvider client={queryClient}>
            {children}
        </TanStackProvider>
    )
 }