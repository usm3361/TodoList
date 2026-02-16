import { createContext,useContext } from "react";


export const TodosContext = createContext(null);

export function useTodosContext(){
    const context = useContext(TodosContext);
    if (!context) {
      throw new Error("useTodosContext must be used within a TodosProvider");
    }
    return context;
}
