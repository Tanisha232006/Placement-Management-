import { Outlet, useNavigate } from "react-router-dom";
import Admin_Footer from "./Admin_Footer";
import Admin_Header from "./Admin_Header";
import AuthServices from "../../services/AuthServices";
import { useEffect } from "react";
import { toast } from "react-toastify";

function Admin_Layout() {

    const UserType = AuthServices.getUserType()

    const nav = useNavigate()

    useEffect(() => {
        if (UserType != 1) {
            toast.warning("Access Denied")
            nav('/login')
        }
    })

    return (
        <>
            <Admin_Header />
            <Outlet />
            <Admin_Footer />

        </>

    )
}
export default Admin_Layout