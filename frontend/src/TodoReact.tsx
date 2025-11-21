import "./App.css"
import type {ToDoComponentProps} from "./types.ts";



export default function Todo(props: ToDoComponentProps){

    return(

        <>
            <div className="toDoMain">
            <h1>Todo</h1>
            <h2>Id: {props.id} </h2>
            <h2>Description: {props.description} </h2>
            <h2>Status: {props.status} </h2>
            <div>
                <button>Erledigt</button>
                <button>Bearbeiten</button>

            </div>
            </div>
        </>

    )


}