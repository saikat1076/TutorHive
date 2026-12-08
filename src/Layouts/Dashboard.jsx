import { NavLink, Outlet } from "react-router-dom";

const Dashboard=()=>{
return(
    <div className="navbar-center lg:flex space-x-3">
                <ul className="menu menu-horizontal px-1 space-x-3">
                    <NavLink className={({ isActive }) => `font-bold text-sm ${isActive ? "rounded-md btn btn-sm bg-blue-600 text-white" : "rounded-md btn btn-sm btn-outline"}`} to="add-tutorials">Add Tutorials</NavLink>
                    <NavLink className={({ isActive }) => `font-bold text-lg ${isActive ? "rounded-md btn bg-blue-600" : "rounded-md btn btn-outline"}`} to="my-tutorials">My Tutorials</NavLink>
                </ul>
                <Outlet></Outlet>
                </div>
);
};
export default Dashboard;