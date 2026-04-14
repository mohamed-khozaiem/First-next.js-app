
export const metadata = {
    title: "articles"
}

export default function Articles({children}){
   
    return(
        <div>
            <h1>Articles</h1>
            <div style={{
                width:"80%",
                background:"blue",
                color:"white",
                borderRadius:"5px",
            }}>
                {children}
            </div>
        </div>
    )
}