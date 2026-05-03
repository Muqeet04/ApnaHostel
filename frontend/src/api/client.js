const API_URL="http://localhost:8000"
async function request(endpoint,options={}){
    const token=localStorage.getItem("token")
    const headers=options.headers||{}
    if(token)headers["Authorization"]=`Bearer ${token}`
    if(!(options.body instanceof FormData))headers["Content-Type"]="application/json"
    const res=await fetch(`${API_URL}${endpoint}`,{...options,headers})
    if(!res.ok){
        const err=await res.json().catch(()=>({}))
        throw new Error(err.detail||"Request failed")
    }
    return res.json()
}
export const api={
    get:(url)=>request(url),
    post:(url,data)=>request(url,{method:"POST",body:JSON.stringify(data)}),
    patch:(url,data)=>request(url,{method:"PATCH",body:JSON.stringify(data)}),
    upload:(url,formData)=>request(url,{method:"POST",body:formData}),
    login:async(email,password)=>{
        const res=await request("/api/auth/login",{method:"POST",body:JSON.stringify({email,password})})
        localStorage.setItem("token",res.access_token)
        localStorage.setItem("user",JSON.stringify(res.user))
        return res
    },
    register:async(data)=>{
        const res=await request("/api/auth/register",{method:"POST",body:JSON.stringify(data)})
        localStorage.setItem("token",res.access_token)
        localStorage.setItem("user",JSON.stringify(res.user))
        return res
    },
    logout:()=>{localStorage.removeItem("token");localStorage.removeItem("user");window.location.href="/login"},
    getUser:()=>{try{return JSON.parse(localStorage.getItem("user"))}catch{return null}},
    isAuthenticated:()=>!!localStorage.getItem("token")
}
