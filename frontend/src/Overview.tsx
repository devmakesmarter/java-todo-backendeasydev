import TodoReact from "./TodoReact";
import  axios from "axios";
import {useEffect, useState} from "react";
import type {ToDoComponentProps} from "./types.ts";


export default function Overview(){

    const [alltodos, setAllTodos] = useState<ToDoComponentProps[]>([])

    function Request(){
        axios.get("/api/todo")
            .then((e) => setAllTodos(e.data))
    }

    useEffect(() =>{
        Request()
        console.log(alltodos)

    }, [])


    console.log(alltodos)


    return(
    <>
        {alltodos.map(todo => (
            <TodoReact id={todo.id} description={todo.description} status={todo.status}/>
        ))
        }

        <TodoReact/>
        <TodoReact/>
        <TodoReact/>
    </>
    )

}