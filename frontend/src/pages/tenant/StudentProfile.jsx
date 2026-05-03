import{useAuth}from"../../context/AuthContext"
export default function StudentProfile(){
    const{user}=useAuth()
    return(
        <div className="animate-in" style={{display:"grid",gridTemplateColumns:"340px 1fr",gap:32}}>
            <div>
                <div className="card" style={{textAlign:"center",marginBottom:20}}>
                    <div style={{width:120,height:120,borderRadius:"var(--radius-full)",background:"var(--surface-container)",margin:"0 auto 16px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:48}}>👤</div>
                    <h2 style={{fontSize:20,fontWeight:600}}>{user?.full_name}</h2>
                    <p style={{color:"var(--on-surface-variant)",fontSize:14}}>Student</p>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginTop:16,padding:"8px 16px",background:"var(--surface-container)",borderRadius:"var(--radius-full)"}}>
                        <span style={{fontSize:13,color:"var(--on-surface-variant)"}}>Account Status</span>
                        <span className="chip chip-success" style={{fontSize:11}}>{user?.is_verified?"Verified":"Unverified"}</span>
                    </div>
                    <div style={{marginTop:20,display:"flex",flexDirection:"column",gap:8}}>
                        <button className="btn btn-primary" style={{width:"100%",justifyContent:"center"}}>Edit Profile</button>
                        <button className="btn btn-secondary" style={{width:"100%",justifyContent:"center"}}>Change Password</button>
                    </div>
                </div>
                <div className="card">
                    <h3 style={{fontSize:18,fontWeight:600,marginBottom:12}}>Student ID</h3>
                    <p style={{fontSize:13,color:"var(--on-surface-variant)",marginBottom:16}}>Upload your valid university ID to access student-only rates.</p>
                    <div className="upload-zone"><p style={{fontSize:14}}>📄 Click to upload</p><p style={{fontSize:12,color:"var(--on-surface-variant)",marginTop:4}}>PDF, JPG or PNG (Max 5MB)</p></div>
                </div>
            </div>
            <div>
                <div className="card" style={{marginBottom:20}}>
                    <h3 style={{fontSize:20,fontWeight:600,marginBottom:20}}>Personal Details</h3>
                    <hr style={{border:"none",borderTop:"1px solid var(--outline-variant)",marginBottom:20}}/>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
                        <div><label className="label">First Name</label><input className="input" defaultValue={user?.full_name?.split(" ")[0]||""}/></div>
                        <div><label className="label">Last Name</label><input className="input" defaultValue={user?.full_name?.split(" ").slice(1).join(" ")||""}/></div>
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
                        <div><label className="label">Email Address</label><input className="input" defaultValue={user?.email||""}/></div>
                        <div><label className="label">Phone Number</label><input className="input" defaultValue={user?.phone_number||""}/></div>
                    </div>
                    <div><label className="label">Permanent Address</label><input className="input" placeholder="123 Street, City"/></div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:20}}>
                    <div className="card">
                        <h3 style={{fontSize:18,fontWeight:600,marginBottom:16}}>University Info</h3>
                        <div style={{marginBottom:12}}><label className="label">Institution Name</label><input className="input" placeholder="University name"/></div>
                        <div style={{marginBottom:12}}><label className="label">Course</label><input className="input" placeholder="BSc Computer Science"/></div>
                        <div><label className="label">Expected Graduation</label><input className="input" type="month"/></div>
                    </div>
                    <div className="card">
                        <h3 style={{fontSize:18,fontWeight:600,marginBottom:16}}>Emergency Contact</h3>
                        <div style={{marginBottom:12}}><label className="label">Contact Name</label><input className="input" placeholder="Full name"/></div>
                        <div style={{marginBottom:12}}><label className="label">Relationship</label><select className="input"><option>Parent</option><option>Sibling</option><option>Other</option></select></div>
                        <div><label className="label">Phone Number</label><input className="input" placeholder="+92 300 0000000"/></div>
                    </div>
                </div>
                <div className="card" style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div><h3 style={{fontSize:18,fontWeight:600}}>Communication Preferences</h3><p style={{fontSize:13,color:"var(--on-surface-variant)",marginTop:4}}>Receive updates about bookings and property notices.</p></div>
                    <button className="btn btn-primary">Save Changes</button>
                </div>
            </div>
        </div>
    )
}
