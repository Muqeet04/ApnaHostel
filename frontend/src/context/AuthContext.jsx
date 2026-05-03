import{createContext,useContext,useState,useEffect}from"react"
import{api}from"../api/client"
const AuthContext=createContext(null)
export function AuthProvider({children}){
    const[user,setUser]=useState(api.getUser())
    const[loading,setLoading]=useState(true)
    useEffect(()=>{
        if(api.isAuthenticated()){
            api.get("/api/auth/me").then(u=>{setUser(u);localStorage.setItem("user",JSON.stringify(u))}).catch(()=>{api.logout()}).finally(()=>setLoading(false))
        }else{setLoading(false)}
    },[])
    const login=async(email,password)=>{const res=await api.login(email,password);setUser(res.user);return res}
    const register=async(data)=>{const res=await api.register(data);setUser(res.user);return res}
    const logout=()=>{setUser(null);api.logout()}
    return <AuthContext.Provider value={{user,login,register,logout,loading}}>{children}</AuthContext.Provider>
}
export const useAuth=()=>useContext(AuthContext)
