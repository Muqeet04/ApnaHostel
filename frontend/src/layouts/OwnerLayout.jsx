import{Link,Outlet,useLocation}from"react-router-dom"
import{useAuth}from"../context/AuthContext"
const sideItems=[
    {path:"/owner",label:"Overview",icon:"📊"},
    {path:"/owner/properties",label:"Properties",icon:"🏢"},
    {path:"/owner/rooms",label:"Rooms",icon:"🛏️"},
    {path:"/owner/applications",label:"Applications",icon:"📋"},
    {path:"/owner/maintenance",label:"Maintenance",icon:"🔧"},
    {path:"/owner/reports",label:"Reports",icon:"📈"}
]
export default function OwnerLayout(){
    const{user,logout}=useAuth()
    const location=useLocation()
    const isDark=["/owner/applications"].includes(location.pathname)||location.pathname.includes("report")
    return(
        <div className={isDark?"dark":""} style={{display:"flex",minHeight:"100vh",background:"var(--surface)"}}>
            <aside style={{width:"var(--sidebar-width)",background:"var(--surface-container-low)",borderRight:"1px solid var(--outline-variant)",display:"flex",flexDirection:"column",position:"fixed",height:"100vh",overflow:"auto"}}>
                <div style={{padding:"20px 24px",borderBottom:"1px solid var(--outline-variant)"}}>
                    <div style={{display:"flex",alignItems:"center",gap:12}}>
                        <div style={{width:40,height:40,borderRadius:"var(--radius-lg)",background:"var(--primary)",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--on-primary)",fontWeight:700,fontSize:16}}>A</div>
                        <div><div style={{fontSize:16,fontWeight:700,color:"var(--primary)"}}>ApnaHostel</div><div style={{fontSize:12,color:"var(--on-surface-variant)",textTransform:"uppercase",letterSpacing:"0.05em"}}>Owner Portal</div></div>
                    </div>
                </div>
                <nav style={{padding:"12px 0",flex:1}}>
                    {sideItems.map(item=>{
                        const active=location.pathname===item.path
                        return(
                            <Link key={item.path} to={item.path} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 24px",fontSize:14,fontWeight:active?600:400,color:active?"var(--primary)":"var(--on-surface-variant)",background:active?"var(--primary-container)":"transparent",borderLeft:active?"3px solid var(--primary)":"3px solid transparent",textDecoration:"none",transition:"all 0.2s"}}>
                                <span>{item.icon}</span>{item.label}
                            </Link>
                        )
                    })}
                </nav>
                <div style={{padding:"16px 24px",borderTop:"1px solid var(--outline-variant)"}}>
                    <Link to="/owner/properties" className="btn btn-primary" style={{width:"100%",justifyContent:"center"}}>+ Add Property</Link>
                    <div style={{marginTop:16,display:"flex",flexDirection:"column",gap:8}}>
                        <Link to="/search" style={{fontSize:14,color:"var(--on-surface-variant)"}}>Switch to Tenant</Link>
                        <button onClick={logout} style={{fontSize:14,color:"var(--on-surface-variant)",background:"none",border:"none",textAlign:"left",cursor:"pointer"}}>Sign Out</button>
                    </div>
                </div>
            </aside>
            <main style={{marginLeft:"var(--sidebar-width)",flex:1,padding:"32px 40px",maxWidth:1200}}>
                <Outlet/>
            </main>
        </div>
    )
}
