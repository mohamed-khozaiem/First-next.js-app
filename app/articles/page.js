import Link from "next/link";
export default function(){
    return(
        <div>
            <h3>this is articles page</h3>
            <button>
                <Link href="/posts">take me to th posts page</Link>
            </button>
        </div>
    )
}