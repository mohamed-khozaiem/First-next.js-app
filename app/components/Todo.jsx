"use client"
import {useEffect, useState, useTransition } from "react"

export default function Todo(){
    const [todo, setTodo] = useState({});
    const [isPending, startTransition] = useTransition();
    useEffect(async () =>{
        startTransition(async () =>{
        const response = await fetch ('https://jsonplaceholder.typicode.com/todos/1',
            {
                next: {
                    revalidate: 60
                },
            }
        );
        const result = await response.json()
        setTodo(result)
        })
    },[])

return(
    <div>
        <h1>{todo.title}</h1>
    </div>
)
}