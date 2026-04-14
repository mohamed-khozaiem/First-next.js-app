import React from "react"
export default function(props){
    const id = React.use(props.params)
    return(
        <div>
            <h1>
                mohamad's articles
            </h1>
            <h1>{id.userArticles}</h1>
        </div>
    )
}