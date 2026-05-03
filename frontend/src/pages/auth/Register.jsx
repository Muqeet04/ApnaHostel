import{useState}from"react"
import{useAuth}from"../../context/AuthContext"
import{Link,useNavigate}from"react-router-dom"
export default function Register(){
    const[form,setForm]=useState({email:"",password:"",full_name:"",phone_number:"",role:"tenant",profile_type:"student",cnic_number:""})
    const[error,setError]=useState("")
    const[loading,setLoading]=useState(false)
    const{register}=useAuth()
    const navigate=useNavigate()
    const update=(k,v)=>setForm(p=>({...p,[k]:v}))
    const handleSubmit=async(e)=>{
        e.preventDefault();setError("");setLoading(true)
        try{
            const res=await register(form)
            navigate(res.user.role==="owner"?"/owner":"/search")
        }catch(err){setError(err.message)}finally{setLoading(false)}
    }
    return(
        <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--surface)"}}>
            <div style={{width:480,padding:40}} className="card animate-in">
                <div style={{textAlign:"center",marginBottom:32}}>
                    <h1 style={{fontSize:28,fontWeight:700,color:"var(--primary)"}}>Join ApnaHostel</h1>
                    <p style={{color:"var(--on-surface-variant)",marginTop:8}}>Create your account</p>
                </div>
                {error&&<div style={{padding:"10px 14px",background:"var(--error-container)",color:"var(--error)",borderRadius:"var(--radius)",marginBottom:16,fontSize:14}}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div style={{marginBottom:16}}>
                        <label className="label">Full Name</label>
                        <input className="input" value={form.full_name} onChange={e=>update("full_name",e.target.value)} placeholder="John Doe" required/>
                    </div>
                    <div style={{marginBottom:16}}>
                        <label className="label">Email</label>
                        <input className="input" type="email" value={form.email} onChange={e=>update("email",e.target.value)} placeholder="you@example.com" required/>
                    </div>
                    <div style={{marginBottom:16}}>
                        <label className="label">Password</label>
                        <input className="input" type="password" value={form.password} onChange={e=>update("password",e.target.value)} placeholder="Min 6 characters" required/>
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
                        <div>
                            <label className="label">Role</label>
                            <select className="input" value={form.role} onChange={e=>update("role",e.target.value)}>
                                <option value="tenant">Tenant</option>
                                <option value="owner">Owner</option>
                            </select>
                        </div>
                        {form.role==="tenant"&&<div>
                            <label className="label">Profile Type</label>
                            <select className="input" value={form.profile_type} onChange={e=>update("profile_type",e.target.value)}>
                                <option value="student">Student</option>
                                <option value="professional">Professional</option>
                            </select>
                        </div>}
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:24}}>
                        <div>
                            <label className="label">Phone</label>
                            <input className="input" value={form.phone_number} onChange={e=>update("phone_number",e.target.value)} placeholder="+92 300 0000000"/>
                        </div>
                        <div>
                            <label className="label">CNIC</label>
                            <input className="input" value={form.cnic_number} onChange={e=>update("cnic_number",e.target.value)} placeholder="00000-0000000-0"/>
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg" style={{width:"100%",justifyContent:"center"}} disabled={loading}>{loading?"Creating...":"Create Account"}</button>
                </form>
                <p style={{textAlign:"center",marginTop:20,fontSize:14,color:"var(--on-surface-variant)"}}>
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </div>
        </div>
    )
}
