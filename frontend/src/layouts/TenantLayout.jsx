import{Link,Outlet,useLocation}from"react-router-dom"
import{useAuth}from"../context/AuthContext"
const navItems=[
    {path:"/search",label:"Search"},
    {path:"/bookings",label:"Bookings"},
    {path:"/profile",label:"Profile"}
]
export default function TenantLayout(){
    const{user,logout}=useAuth()
    const location=useLocation()
    const isDark=["/bookings","/applications"].includes(location.pathname)||location.pathname.includes("professional")
    return(
        <div className={isDark?"dark":""} style={{minHeight:"100vh",background:"var(--surface)"}}>
            <nav style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 32px",height:64,borderBottom:"1px solid var(--outline-variant)",background:"var(--surface-container-low)"}}>
                <div style={{display:"flex",alignItems:"center",gap:32}}>
                    <Link to="/search" style={{fontSize:20,fontWeight:700,color:"var(--primary)",textDecoration:"none"}}>ApnaHostel</Link>
                    <div style={{display:"flex",gap:24}}>
                        {navItems.map(n=>(
                            <Link key={n.path} to={n.path} style={{fontSize:14,fontWeight:location.pathname===n.path?600:400,color:location.pathname===n.path?"var(--primary)":"var(--on-surface-variant)",textDecoration:"none",borderBottom:location.pathname===n.path?"2px solid var(--primary)":"none",paddingBottom:4}}>{n.label}</Link>
                        ))}
                    </div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:16}}>
                    {user?.role==="owner"&&<Link to="/owner" className="btn btn-secondary btn-sm">Switch to Owner</Link>}
                    <span style={{fontSize:14,color:"var(--on-surface-variant)"}}>{user?.full_name}</span>
                    <button onClick={logout} className="btn btn-secondary btn-sm">Sign Out</button>
                </div>
            </nav>
            <main style={{maxWidth:1200,margin:"0 auto",padding:"32px 24px"}}><Outlet/></main>
        </div>
    )
}
