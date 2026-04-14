import Link from "next/link";

export const metadata ={
    title: "Posts"
}
export default async function PostsList (){
    
    const response = await fetch('https://api.mydummyapi.com/categories/blogs',
        {
            next: {
                revalidate: 120,
            }
        }
    );
    const posts = await response.json()
    const post = posts.map((p)=>{
        return(
            <Link key={p.id} href={`/posts/${p.id}` } style={{width:"70%"}}>
                <div style={{
                    backgroundColor:"skyBlue",
                    borderRadius:"10px",
                    marginTop:"20px",
                    width:"100%",
                    padding:"10px"
                }}>
                    <h1 >{p.title}</h1>
                </div>
            </Link>
      
        )
    })
    return(
        <div style={{
            display:"flex",
            flexDirection:"column",
            justifyContent:"center",
            alignItems:"center",
        }}>
            <h1>
                this is the posts page
            </h1>
            <div style={{
                display:"flex",
                flexDirection:"column",
                justifyContent:"center",
                alignItems:"center",
                width:"70%"
            }}>
                {post}
            </div>
        </div>
    )
}