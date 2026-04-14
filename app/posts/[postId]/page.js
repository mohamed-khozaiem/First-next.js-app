import React from "react";
import GetPost from "@/app/components/getPost"; 
import { Suspense } from "react";



export default function PostDetails ({ params }){

    
  
const promise = React.use(params);
const postId = promise.postId
const Loderjsx = (<div>
    <h1>Loading..</h1>
</div>)

return(
    <>
    <Suspense fallback={Loderjsx}>
    <GetPost id= {postId}/>
    </Suspense>
    <Suspense fallback={Loderjsx}>
    <GetPost id= {postId}/>
    </Suspense>
    </>
    )
 
}