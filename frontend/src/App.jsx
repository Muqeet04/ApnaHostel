import{BrowserRouter,Routes,Route,Navigate}from"react-router-dom"
import{AuthProvider,useAuth}from"./context/AuthContext"
import TenantLayout from"./layouts/TenantLayout"
import OwnerLayout from"./layouts/OwnerLayout"
import Login from"./pages/auth/Login"
import Register from"./pages/auth/Register"
import SearchLanding from"./pages/tenant/SearchLanding"
import SearchResults from"./pages/tenant/SearchResults"
import RoomDetails from"./pages/tenant/RoomDetails"
import MyBookings from"./pages/tenant/MyBookings"
import StudentProfile from"./pages/tenant/StudentProfile"
import ProfessionalProfile from"./pages/tenant/ProfessionalProfile"
import Dashboard from"./pages/owner/Dashboard"
import Verification from"./pages/owner/Verification"
import RoomsManagement from"./pages/owner/RoomsManagement"
import Applications from"./pages/owner/Applications"
import Maintenance from"./pages/owner/Maintenance"
import Reports from"./pages/owner/Reports"
function ProtectedRoute({children,roles}){
    const{user,loading}=useAuth()
    if(loading)return <div style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"100vh"}}><p>Loading...</p></div>
    if(!user)return <Navigate to="/login"/>
    if(roles&&!roles.includes(user.role))return <Navigate to="/"/>
    return children
}
function ProfileRouter(){
    const{user}=useAuth()
    if(user?.profile_type==="professional")return <ProfessionalProfile/>
    return <StudentProfile/>
}
export default function App(){
    return(
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/register" element={<Register/>}/>
                    <Route element={<ProtectedRoute><TenantLayout/></ProtectedRoute>}>
                        <Route path="/search" element={<SearchLanding/>}/>
                        <Route path="/search/results" element={<SearchResults/>}/>
                        <Route path="/room/:id" element={<RoomDetails/>}/>
                        <Route path="/bookings" element={<MyBookings/>}/>
                        <Route path="/profile" element={<ProfileRouter/>}/>
                    </Route>
                    <Route path="/owner" element={<ProtectedRoute roles={["owner","admin"]}><OwnerLayout/></ProtectedRoute>}>
                        <Route index element={<Dashboard/>}/>
                        <Route path="properties" element={<Verification/>}/>
                        <Route path="rooms" element={<RoomsManagement/>}/>
                        <Route path="applications" element={<Applications/>}/>
                        <Route path="maintenance" element={<Maintenance/>}/>
                        <Route path="reports" element={<Reports/>}/>
                    </Route>
                    <Route path="*" element={<Navigate to="/login"/>}/>
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    )
}
