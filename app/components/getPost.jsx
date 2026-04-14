 export default async function GetPost (id){
    console.log(id)
    await new Promise ((resolve) =>{
        setTimeout(() =>{
            resolve();
        },2000)
    })
    const response = await fetch(`https://api.mydummyapi.com/categories/blogs/${id.id}`,
        {
            next: {
                revalidate: 120,
            }
        }
    );
    const post = await response.json()
       return(
            <div style={{
                backgroundColor:"skyBlue",
                borderRadius:"5px",
                marginTop:"20px",
                width:"70%"
            }}>
                <h1>{post.title}</h1>
                <hr/>
                <p>{post.content}</p>
            </div>
        )
   }