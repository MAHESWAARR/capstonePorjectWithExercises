import { Navigate } from "react-router-dom";

function AdminProtectedRoute({children}){

const user = JSON.parse(localStorage.getItem("user"));

if(!user || user.role !== "ADMIN"){
return <Navigate to="/admin/login"/>
}

return children;

}

export default AdminProtectedRoute;