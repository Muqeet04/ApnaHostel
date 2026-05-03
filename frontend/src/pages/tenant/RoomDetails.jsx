import{useState,useEffect}from"react"
import{useParams,useNavigate}from"react-router-dom"
import{api}from"../../api/client"
import{useAuth}from"../../context/AuthContext"
export default function RoomDetails(){
    const{id}=useParams()
    const{user}=useAuth()
    const navigate=useNavigate()
    const[room,setRoom]=useState(null)
    const[loading,setLoading]=useState(true)
    const[booking,setBooking]=useState({check_in_date:"",check_out_date:"",guests:1})
    useEffect(()=>{api.get(`/api/rooms/${id}`).then(setRoom).catch(console.error).finally(()=>setLoading(false))},[id])
    const handleBook=async()=>{
        if(!user){navigate("/login");return}
        try{
            await api.post("/api/bookings",{room_id:id,check_in_date:booking.check_in_date,monthly_rent:room.price_per_month})
            alert("Booking created!")
            navigate("/bookings")
        }catch(err){alert(err.message)}
    }
    if(loading)return <p>Loading...</p>
    if(!room)return <p>Room not found</p>
    const images=room.room_images||[]
    return(
        <div className="animate-in">
            <div style={{display:"flex",gap:8,marginBottom:8}}>
                <span className="chip chip-success">Available Now</span>
                <span className="chip chip-neutral" style={{textTransform:"capitalize"}}>{room.is_ac?"AC Room":"Non-AC"}</span>
            </div>
            <h1 style={{fontSize:28,fontWeight:700,marginBottom:4}}>Room {room.room_number}</h1>
            <p style={{color:"var(--on-surface-variant)",marginBottom:24}}>📍 Capacity: {room.capacity} • Occupancy: {room.occupancy}</p>
            <div style={{display:"flex",gap:32}}>
                <div style={{flex:1}}>
                    <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gridTemplateRows:"200px 200px",gap:8,borderRadius:"var(--radius-lg)",overflow:"hidden",marginBottom:32}}>
                        <div style={{gridRow:"span 2",background:"var(--surface-container)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                            {images[0]?<img src={`http://localhost:8000${images[0]}`} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span style={{fontSize:64,opacity:0.3}}>🏠</span>}
                        </div>
                        {[1,2].map(i=>(
                            <div key={i} style={{background:"var(--surface-container)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                                {images[i]?<img src={`http://localhost:8000${images[i]}`} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span style={{fontSize:32,opacity:0.2}}>🏠</span>}
                            </div>
                        ))}
                    </div>
                    <h2 style={{fontSize:20,fontWeight:600,marginBottom:12}}>About this room</h2>
                    <p style={{color:"var(--on-surface-variant)",lineHeight:1.7,marginBottom:32}}>
                        Experience comfort in this well-maintained room with a capacity of {room.capacity} guests. {room.is_ac?"Features air conditioning for year-round comfort.":"Non-AC room with natural ventilation."} The room is serviced regularly ensuring a clean environment.
                    </p>
                    <hr style={{border:"none",borderTop:"1px solid var(--outline-variant)",margin:"24px 0"}}/>
                    <h2 style={{fontSize:20,fontWeight:600,marginBottom:16}}>Amenities</h2>
                    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
                        {["High-speed Wi-Fi","Shared Kitchen","On-site Laundry",room.is_ac?"Air Conditioning":"Ceiling Fan","24/7 Security","Study Area"].map((a,i)=>(
                            <div key={i} style={{display:"flex",alignItems:"center",gap:8,fontSize:14}}><span style={{color:"var(--primary)"}}>✓</span>{a}</div>
                        ))}
                    </div>
                </div>
                <div style={{width:340}}>
                    <div className="card" style={{position:"sticky",top:24}}>
                        <div style={{marginBottom:16}}><span style={{fontSize:24,fontWeight:700,color:"var(--primary)"}}>${Number(room.price_per_month).toFixed(0)}</span><span style={{color:"var(--on-surface-variant)"}}> / month</span></div>
                        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:1,border:"1px solid var(--outline-variant)",borderRadius:"var(--radius)",overflow:"hidden",marginBottom:12}}>
                            <div style={{padding:12}}>
                                <div style={{fontSize:10,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.08em",color:"var(--on-surface-variant)"}}>Check-in</div>
                                <input type="date" style={{border:"none",background:"transparent",fontSize:14,color:"var(--on-surface)",width:"100%",outline:"none",marginTop:4}} value={booking.check_in_date} onChange={e=>setBooking(p=>({...p,check_in_date:e.target.value}))}/>
                            </div>
                            <div style={{padding:12,borderLeft:"1px solid var(--outline-variant)"}}>
                                <div style={{fontSize:10,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.08em",color:"var(--on-surface-variant)"}}>Check-out</div>
                                <input type="date" style={{border:"none",background:"transparent",fontSize:14,color:"var(--on-surface)",width:"100%",outline:"none",marginTop:4}} value={booking.check_out_date} onChange={e=>setBooking(p=>({...p,check_out_date:e.target.value}))}/>
                            </div>
                        </div>
                        <button onClick={handleBook} className="btn btn-primary" style={{width:"100%",justifyContent:"center",padding:"14px 20px",fontSize:16,marginBottom:8}}>Reserve Now</button>
                        <p style={{textAlign:"center",fontSize:13,color:"var(--on-surface-variant)"}}>You won't be charged yet</p>
                        <hr style={{border:"none",borderTop:"1px solid var(--outline-variant)",margin:"16px 0"}}/>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:14,marginBottom:8}}><span>${Number(room.price_per_month).toFixed(0)} × 1 month</span><span>${Number(room.price_per_month).toFixed(0)}</span></div>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:14,marginBottom:16}}><span>Service fee</span><span>${(Number(room.price_per_month)*0.05).toFixed(0)}</span></div>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:16,fontWeight:600}}><span>Total</span><span>${(Number(room.price_per_month)*1.05).toFixed(0)}</span></div>
                    </div>
                </div>
            </div>
        </div>
    )
}
