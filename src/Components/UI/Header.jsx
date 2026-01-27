import { NavLink } from "react-router-dom";
function Header(){
   


    return (
        <div className="container bg-gray-900  " >
            <div className="grid navbar-grid">
                <div className="logo" >
                    <   NavLink to="/">
                    <h1>World-Atlas</h1>
                    </  NavLink>
                </div>

            <nav className="">
                    <ul className=" ">
                    <li> <NavLink to="/"> home </NavLink></li>
                    <li><NavLink to="/About"> about</NavLink></li>
                    <li><NavLink to="/Contact"> contact </NavLink></li>
                    <li><NavLink to="/country"> country </NavLink></li>
                    </ul>
                    
                </nav>

            </div>
            
                
            
        </div>
    );
}

export default Header