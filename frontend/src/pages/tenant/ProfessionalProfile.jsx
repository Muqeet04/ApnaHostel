import{useAuth}from"../../context/AuthContext"
export default function ProfessionalProfile(){
    const{user}=useAuth()
    return(
        <div className="animate-in" style={{display:"grid",gridTemplateColumns:"340px 1fr",gap:32}}>
            <div>
                <div className="card" style={{textAlign:"center",marginBottom:20}}>
                    <div style={{width:120,height:120,borderRadius:"var(--radius-lg)",background:"var(--surface-container)",margin:"0 auto 16px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:48}}>👤</div>
                    <h2 style={{fontSize:20,fontWeight:600}}>{user?.full_name}</h2>
                    <p style={{color:"var(--on-surface-variant)",fontSize:14}}>Professional</p>
                    <div style={{display:"flex",alignItems:"center",gap:8,justifyContent:"center",marginTop:12}}><span style={{fontSize:13}}>Profile Completion</span><span style={{color:"var(--primary)",fontWeight:600}}>85%</span></div>
                    <div style={{height:4,background:"var(--surface-container)",borderRadius:2,marginTop:8}}><div style={{height:"100%",width:"85%",background:"var(--primary)",borderRadius:2}}/></div>
                    <div style={{marginTop:20,display:"flex",flexDirection:"column",gap:8}}>
                        <button className="btn btn-primary" style={{width:"100%",justifyContent:"center"}}>✏ Edit Profile</button>
                        <button className="btn btn-secondary" style={{width:"100%",justifyContent:"center"}}>🔗 Connect LinkedIn</button>
                    </div>
                </div>
                <div className="card">
                    <h3 style={{fontSize:18,fontWeight:600,marginBottom:16}}>Verification Status</h3>
                    <div style={{display:"flex",flexDirection:"column",gap:12}}>
                        <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{color:"var(--primary)"}}>✓</span><span style={{fontSize:14}}>Email Verified</span></div>
                        <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{color:"var(--primary)"}}>✓</span><span style={{fontSize:14}}>Phone Verified</span></div>
                        <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{color:"var(--outline)"}}>○</span><span style={{fontSize:14,color:"var(--on-surface-variant)"}}>Employment Verification Pending</span></div>
                    </div>
                </div>
            </div>
            <div>
                <div className="card" style={{marginBottom:20}}>
                    <h3 style={{fontSize:20,fontWeight:600,marginBottom:20}}>💼 Professional Details</h3>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
                        <div><label className="label">Current Employer</label><input className="input" placeholder="Company name"/></div>
                        <div><label className="label">Job Title</label><input className="input" placeholder="Software Engineer"/></div>
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
                        <div><label className="label">Industry</label><input className="input" placeholder="Technology / Software"/></div>
                        <div><label className="label">Annual Income Range</label><select className="input"><option>$30k - $50k</option><option>$50k - $100k</option><option>$100k - $150k</option></select></div>
                    </div>
                    <div><label className="label">Work Arrangement</label><span className="chip chip-neutral">Hybrid (3 days in-office)</span></div>
                </div>
                <div className="card">
                    <h3 style={{fontSize:20,fontWeight:600,marginBottom:20}}>🏠 Housing Preferences</h3>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
                        <div><label className="label">Desired Move-in Date</label><input className="input" type="date"/></div>
                        <div><label className="label">Lease Duration</label><select className="input"><option>6 Months</option><option>12 Months</option></select></div>
                    </div>
                    <div><label className="label">Must-Have Amenities</label>
                        <div style={{display:"flex",gap:8,marginTop:8,flexWrap:"wrap"}}>
                            {["High-Speed Internet","Dedicated Workspace","Parking Spot","Gym Access"].map((a,i)=><span key={i} className="chip chip-success">{a}</span>)}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
