import { BrowserRouter, Routes, Route } from "react-router-dom";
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
import Addcategory from "./components/admin/category-jobs/Addcategory";
import ManageCategory from "./components/admin/category-jobs/ManageCategory";
import Register from "./components/user/Register";
import ManageJobs from "./components/admin/category-jobs/ManageJobs";
import AddJobs from "./components/company/AddJob";
import ViewJobs from "./components/user/apply-job/ViewJobs";
import CompLayout from "./layout/company/CompLayout";
import CompHome from "./components/company/CompHome";
// import JobAdd from "./components/company/jobadd";
import UpdateCategory from "./components/admin/category-jobs/UpdateCategory";
import CreateResume from "./components/user/resume-template/CreateResume";
import PreviewResume from "./components/user/resume-template/PreviewResume";

import ViewCategory from "./components/user/apply-job/ViewCategory";
import ChooseTemplate from "./components/user/resume-template/ChooseTemplate";
import UploadResume from "./components/user/resume-template/UploadResume";
import ViewApplication from "./components/company/ViewApplication";
import MyApplications from "./components/user/MyApplications";
import  {Payment}  from "./components/user/Pay";
import AddResult from "./components/company/AddResult";
import ManageResults from "./components/company/ManageResults";
import Results from "./components/user/Results";




function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Userlayout />}>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/jobsingle" element={<Jobsingle />} />
            <Route path="/postjob" element={<Postjob />} />
            <Route path="/joblisting" element={<Joblisting />} />
            <Route path="/services" element={<Services />} />
            <Route path="/servicesingle" element={<Servicesingle />} />
            <Route path="/blogsingle" element={<Blogsingle />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/portfoliosingle" element={<Portfoliosingle />} />
            <Route path="/testimonial" element={<Testimonial />} />
            <Route path="/FAQ" element={<FAQ />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/view-jobs" element={<ViewJobs />} />

            <Route path="/createresume" element={<CreateResume />} />
            <Route path="/Payment" element={<Payment />} />
            <Route path="/view-category" element={<ViewCategory />} />
          <Route path="/uploadresume" element={<UploadResume />} />
          <Route path="/myapplications" element={<MyApplications/>} />
          <Route path="/results" element={<Results/>} />


          






          </Route>
<Route path="/previewresume/:id" element={<PreviewResume />} />
          <Route path="/choosetemplate/:id" element={<ChooseTemplate />} />


          <Route path="/admin" element={<Admin_Layout />}>
            <Route index element={<Admin_Home />} />
            <Route path="/admin/addcategory" element={<Addcategory />} />
            <Route path="/admin/managecategory" element={<ManageCategory />} />
            <Route path="/admin/managejobs" element={<ManageJobs />} />
            <Route path="/admin/addjobs" element={<AddJobs />} />
            <Route path="/admin/updatecategory/:id" element={<UpdateCategory />} />



          </Route>

          <Route path="/company" element={<CompLayout />}>
            <Route index element={<CompHome />} />
            <Route path="/company/addjobs" element={<AddJobs />} />
            <Route path="/company/viewapplication" element={<ViewApplication />} />
            <Route path="/company/addresult" element={<AddResult />} />
            <Route path="/company/manageresults" element={<ManageResults/>} />






          </Route>





        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>

  );
}
export default App
