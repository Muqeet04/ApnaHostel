import{useState}from"react"
import{api}from"../../api/client"
import{useAuth}from"../../context/AuthContext"
export default function Verification(){
    const{user}=useAuth()
    const[step,setStep]=useState(1)
    const[form,setForm]=useState({cnic:"",hostel_name:"",property_type:"boys",capacity:"",city:"",address:""})
    const[hostelId,setHostelId]=useState(null)
    const[vrId,setVrId]=useState(null)
    const[msg,setMsg]=useState("")
    const update=(k,v)=>setForm(p=>({...p,[k]:v}))
    const createHostel=async()=>{
        try{
            const h=await api.post("/api/hostels",{name:form.hostel_name,address:form.address,city:form.city,gender_type:form.property_type,description:`${form.capacity} bed capacity`})
            setHostelId(h.id)
            const vr=await api.post("/api/verification",{hostel_id:h.id})
            setVrId(vr.id)
            setStep(3)
        }catch(err){setMsg(err.message)}
    }
    const uploadFile=async(endpoint,file)=>{
        const fd=new FormData();fd.append("file",file)
        try{await api.upload(`/api/verification/${vrId}/${endpoint}`,fd)}catch(err){setMsg(err.message)}
    }
    const uploadImages=async(files)=>{
        const fd=new FormData()
        let i=0;while(i<files.length){fd.append("files",files[i]);i++}
        try{await api.upload(`/api/verification/${vrId}/upload-images`,fd)}catch(err){setMsg(err.message)}
    }
    const steps=[{n:1,label:"Identity"},{n:2,label:"Property"},{n:3,label:"Room Details"},{n:4,label:"Review"}]
    return(
        <div className="animate-in">
            <h1 className="page-title" style={{marginBottom:4}}>Owner Verification</h1>
            <p className="page-subtitle" style={{marginBottom:32}}>Please provide the necessary documents to verify your property and identity.</p>
            <div style={{display:"flex",alignItems:"center",marginBottom:40}}>
                {steps.map((s,i)=>(
                    <div key={i} style={{display:"flex",alignItems:"center",flex:i<3?1:"none"}}>
                        <div style={{width:32,height:32,borderRadius:"var(--radius-full)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:600,background:step>s.n?"var(--primary)":step===s.n?"var(--primary)":"var(--surface-container)",color:step>=s.n?"var(--on-primary)":"var(--on-surface-variant)",border:step<s.n?"1px solid var(--outline-variant)":"none"}}>{step>s.n?"✓":s.n}</div>
                        <span style={{marginLeft:8,fontSize:13,color:step>=s.n?"var(--primary)":"var(--on-surface-variant)",fontWeight:step===s.n?600:400}}>{s.label}</span>
                        {i<3&&<div style={{flex:1,height:2,background:step>s.n?"var(--primary)":"var(--outline-variant)",margin:"0 16px"}}/>}
                    </div>
                ))}
            </div>
            {msg&&<div style={{padding:"10px 14px",background:"var(--error-container)",color:"var(--error)",borderRadius:"var(--radius)",marginBottom:16,fontSize:14}}>{msg}</div>}
            {step===1&&(
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24}}>
                    <div className="card"><h2 style={{fontSize:20,fontWeight:600,marginBottom:20}}>🪪 Identity Verification</h2>
                        <div style={{marginBottom:16}}><label className="label">National Identity Number (CNIC)</label><input className="input" value={form.cnic} onChange={e=>update("cnic",e.target.value)} placeholder="00000-0000000-0"/></div>
                        <div><label className="label">CNIC Photo Upload</label><div className="upload-zone"><input type="file" accept="image/*" onChange={e=>{if(vrId&&e.target.files[0])uploadFile("upload-cnic",e.target.files[0])}} style={{display:"none"}} id="cnic-upload"/><label htmlFor="cnic-upload" style={{cursor:"pointer"}}><p>📄 Click to upload or drag and drop</p><p style={{fontSize:12,color:"var(--on-surface-variant)",marginTop:4}}>PNG, JPG up to 5MB</p></label></div></div>
                    </div>
                    <div className="card"><h2 style={{fontSize:20,fontWeight:600,marginBottom:20}}>🏢 Property Details</h2>
                        <div style={{marginBottom:16}}><label className="label">Hostel Name</label><input className="input" value={form.hostel_name} onChange={e=>update("hostel_name",e.target.value)} placeholder="e.g. Sunrise Horizon Hostel"/></div>
                        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
                            <div><label className="label">Property Type</label><select className="input" value={form.property_type} onChange={e=>update("property_type",e.target.value)}><option value="boys">Boys Hostel</option><option value="girls">Girls Hostel</option><option value="co-living">Co-living</option></select></div>
                            <div><label className="label">Total Capacity</label><input className="input" type="number" value={form.capacity} onChange={e=>update("capacity",e.target.value)} placeholder="Beds"/></div>
                        </div>
                        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
                            <div><label className="label">City</label><input className="input" value={form.city} onChange={e=>update("city",e.target.value)} placeholder="Lahore"/></div>
                            <div><label className="label">Address</label><input className="input" value={form.address} onChange={e=>update("address",e.target.value)} placeholder="Street address"/></div>
                        </div>
                    </div>
                </div>
            )}
            {step===2&&<div className="card"><h2 style={{fontSize:20,fontWeight:600,marginBottom:20}}>Ownership Proof</h2><p style={{marginBottom:16,color:"var(--on-surface-variant)"}}>Upload title deed or utility bill.</p><div className="upload-zone"><input type="file" accept="image/*,.pdf" onChange={e=>{if(vrId&&e.target.files[0])uploadFile("upload-proof",e.target.files[0])}} style={{display:"none"}} id="proof-upload"/><label htmlFor="proof-upload" style={{cursor:"pointer"}}><p>📄 Title Deed / Utility Bill</p><p style={{fontSize:12,color:"var(--on-surface-variant)",marginTop:4}}>Required for verification</p></label></div></div>}
            {step===3&&<div className="card"><h2 style={{fontSize:20,fontWeight:600,marginBottom:20}}>🖼 Room Visuals</h2><p style={{marginBottom:16,color:"var(--on-surface-variant)"}}>Upload photos of the rooms.</p><div className="upload-zone"><input type="file" accept="image/*" multiple onChange={e=>{if(vrId&&e.target.files.length)uploadImages(e.target.files)}} style={{display:"none"}} id="room-upload"/><label htmlFor="room-upload" style={{cursor:"pointer"}}><p>📷 Add Photos (multiple)</p><p style={{fontSize:12,color:"var(--on-surface-variant)",marginTop:4}}>Select multiple room photos</p></label></div></div>}
            {step===4&&<div className="card" style={{textAlign:"center",padding:48}}><h2 style={{fontSize:24,fontWeight:600,marginBottom:12}}>✓ Review & Submit</h2><p style={{color:"var(--on-surface-variant)",marginBottom:24}}>Your verification request has been submitted. An admin will review your documents.</p><span className="chip chip-warning">Pending Review</span></div>}
            <div style={{display:"flex",justifyContent:"flex-end",gap:12,marginTop:24}}>
                {step>1&&<button className="btn btn-secondary" onClick={()=>setStep(s=>s-1)}>Back</button>}
                {step===1&&<button className="btn btn-primary" onClick={createHostel}>Next: Property Details</button>}
                {step===2&&<button className="btn btn-primary" onClick={()=>setStep(3)}>Next: Room Details</button>}
                {step===3&&<button className="btn btn-primary" onClick={()=>setStep(4)}>Submit for Review</button>}
            </div>
        </div>
    )
}
