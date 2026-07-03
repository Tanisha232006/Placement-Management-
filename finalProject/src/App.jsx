import { BrowserRouter, Routes ,Route } from "react-router-dom";
import Home from "./components/user/Home";
import Userlayout from "./layout/user/Userlayout";
import Header from "./layout/user/Header";
import About from "./components/user/About";
import Jobsingle from "./components/user/Jobsingle";
import Postjob from "./components/user/Postjob";
import Joblisting from "./components/user/Joblisting";
import Services from "./components/user/Services";
import Servicesingle from "./components/user/Servicesingle";
import Blogsingle from "./components/user/Blogsingle";
import Portfolio from "./components/user/Portfolio";
import Portfoliosingle from "./components/user/Portfoliosingle";
import Testimonial from "./components/user/Testimonial";
import FAQ from "./components/user/FAQ";
import Gallery from "./components/user/Gallery";
import Blog from "./components/user/Blog";
import Contact from "./components/user/Contact";
// import Postajob from "./components/user/postajob";
import Login from "./components/user/Login";
import { ToastContainer } from "react-toastify";
import Admin_Layout from "./layout/admin/Admin_Layout";
import Admin_Home from "./components/admin/Admin_Home";
import Addcategory from "./components/admin/Addcategory";
import ManageCategory from "./components/admin/ManageCategory";
import Register from "./components/user/Register";


function App(){
  return(
<>
<BrowserRouter>
<Routes>
  <Route path="/" element={<Userlayout/>}>
     <Route index element={<Home/>}/>
     <Route path="/About" element={<About/>}/>
     <Route path="/Jobsingle" element={<Jobsingle/>}/>
     <Route path="/Postjob" element={<Postjob/>}/>
     <Route path="/Joblisting" element={<Joblisting/>}/>
     <Route path="/Services" element={<Services/>}/>
     <Route path="/Servicesingle" element={<Servicesingle/>}/>
     <Route path="/Blogsingle" element={<Blogsingle/>}/>
     <Route path="/Portfolio" element={<Portfolio/>}/>
     <Route path="/Portfoliosingle" element={<Portfoliosingle/>}/>
     <Route path="/Testimonial" element={<Testimonial/>}/>
     <Route path="/FAQ" element={<FAQ/>}/>
     <Route path="/Gallery" element={<Gallery/>}/>
     <Route path="/Blog" element={<Blog/>}/>
     <Route path="/Contact" element={<Contact/>}/>
     {/* Extra */}
     {/* <Route path="/Postajob" element={<Postajob/>}/> */}
     <Route path="/login" element={<Login/>}/>
     <Route path="/register" element={<Register/>}/>

</Route>

<Route path="/admin"element={<Admin_Layout/>}>
     <Route index element={<Admin_Home/>}/>
     <Route path="/admin/Addcategory" element={<Addcategory/>}/>
     <Route path="/admin/ManageCategory" element={<ManageCategory/>}/>

</Route>










  
    


  
  
  

</Routes>
</BrowserRouter>
<ToastContainer/>
</>

  );
}
export default App