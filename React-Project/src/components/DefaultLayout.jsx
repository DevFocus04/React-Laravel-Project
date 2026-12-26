import { Link, Navigate, Outlet } from "react-router-dom";
import { useStateContext } from "../context/ContextProvider";

export default function DefaultLayout() 
{
    const {user, token,_setToken} = useStateContext();
    
    if(!token){
        return <Navigate to='/Login' />
    }
    const onLogout = (e) => {
        // e.preventDefault()  
        _setToken(null)
        return <Navigate to="/Login" />
    }
    return(
        <div id="defaultLayout">   
            <aside>
                <Link to="/Dashboard">Dashboard</Link>
                <Link to="/Users">Users</Link>
            </aside>
            <div className="content">
                <header>
                    <div>Header</div>
                    <div>
                        <strong style={{padding:"10px"}}> {user.name + " " + user.lastname}</strong>
                        <a href="#" onClick={onLogout} className="btn-logout">Logout</a>
                    </div>
                </header>
                <main>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
