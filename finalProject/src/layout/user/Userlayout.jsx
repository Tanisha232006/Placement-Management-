import Footer from "./Footer"
import Header from "./Header"
import { Outlet } from "react-router-dom"
function Userlayout(){
    return(
        <>
        <Header/>
        <Outlet/>
        <Footer/>
        
        
        </>
    );
}
export default Userlayout
