import{useState}from"react"
import{useAuth}from"../../context/AuthContext"
import{Link,useNavigate}from"react-router-dom"
export default function Login(){
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    const[error,setError]=useState("")
    const[loading,setLoading]=useState(false)
    const{login}=useAuth()
    const navigate=useNavigate()
    const handleSubmit=async(e)=>{
        e.preventDefault();setError("");setLoading(true)
        try{
            const res=await login(email,password)
            navigate(res.user.role==="owner"?"/owner":"/search")
        }catch(err){setError(err.message)}finally{setLoading(false)}
    }
    return(
        <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--surface)"}}>
            <div style={{width:420,padding:40}} className="card animate-in">
                <div style={{textAlign:"center",marginBottom:32}}>
                    <h1 style={{fontSize:28,fontWeight:700,color:"var(--primary)"}}>ApnaHostel</h1>
                    <p style={{color:"var(--on-surface-variant)",marginTop:8}}>Sign in to your account</p>
                </div>
                {error&&<div style={{padding:"10px 14px",background:"var(--error-container)",color:"var(--error)",borderRadius:"var(--radius)",marginBottom:16,fontSize:14}}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div style={{marginBottom:16}}>
                        <label className="label">Email</label>
                        <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/>
                    </div>
                    <div style={{marginBottom:24}}>
                        <label className="label">Password</label>
                        <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" required/>
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg" style={{width:"100%",justifyContent:"center"}} disabled={loading}>{loading?"Signing in...":"Sign In"}</button>
                </form>
                <p style={{textAlign:"center",marginTop:20,fontSize:14,color:"var(--on-surface-variant)"}}>
                    Don't have an account? <Link to="/register">Create one</Link>
                </p>
            </div>
        </div>
    )
}
