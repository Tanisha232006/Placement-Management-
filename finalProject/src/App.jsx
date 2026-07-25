import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";


// User Components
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
import Login from "./components/user/Login";
import Register from "./components/user/Register";
import CreateResume from "./components/user/resume-template/CreateResume";
import PreviewResume from "./components/user/resume-template/PreviewResume";
import ViewCategory from "./components/user/apply-job/ViewCategory";
import ChooseTemplate from "./components/user/resume-template/ChooseTemplate";
import UploadResume from "./components/user/resume-template/UploadResume";
import { Payment } from "./components/user/Pay";
import ViewJobs from "./components/user/apply-job/ViewJobs";

// Admin Components
import Admin_Layout from "./layout/admin/Admin_Layout";
import Admin_Home from "./components/admin/Admin_Home";
import Addcategory from "./components/admin/category-jobs/Addcategory";
import ManageCategory from "./components/admin/category-jobs/ManageCategory";
import ManageJobs from "./components/admin/category-jobs/ManageJobs";
import UpdateCategory from "./components/admin/category-jobs/UpdateCategory";

// Company Components
import CompLayout from "./layout/company/CompLayout";
import CompHome from "./components/company/CompHome";

// import JobAdd from "./components/company/jobadd";

import ViewApplication from "./components/company/applications/ViewApplication";
import MyApplications from "./components/user/MyApplications";
import AddResult from "./components/company/results/AddResult";
import ManageResults from "./components/company/results/ManageResults";
import Results from "./components/user/Results";

import ContactAdmin from "./components/company/ContactAdmin";
import AddJobs from "./components/company/AddJob";
import StatCount from "./components/admin/complaint-box/StatCount";
import Complaints from "./components/admin/complaint-box/Complaints";
import MyProfile from "./layout/user/Profile/MyProfile";
import EditProfile from "./layout/user/Profile/EditProfile";
import Notification from "./components/user/Notification";






function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>

          {/* USer Side Layout */}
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
            <Route path="/myapplications" element={<MyApplications />} />
            <Route path="/results" element={<Results />} />

          </Route>
          <Route path="/previewresume/:id" element={<PreviewResume />} />
          <Route path="/choosetemplate/:id" element={<ChooseTemplate />} />

          <Route path="/uploadresume" element={<UploadResume />} />
          <Route path="/myapplications" element={<MyApplications />} />

        


        <Route path="/previewresume/:id" element={<PreviewResume />} />
        <Route path="/choosetemplate/:id" element={<ChooseTemplate />} />
        <Route path="/profile" element={<MyProfile />} />
        <Route path="/editprofile" element={<EditProfile />} />
        <Route path="/notifications" element={<Notification />} />

        




        {/* Admin Side Layout */}
        <Route path="/admin" element={<Admin_Layout />}>
          <Route index element={<Admin_Home />} />
          <Route path="/admin/addcategory" element={<Addcategory />} />
          <Route path="/admin/managecategory" element={<ManageCategory />} />
          <Route path="/admin/managejobs" element={<ManageJobs />} />
          <Route path="/admin/addjobs" element={<AddJobs />} />
          <Route path="/admin/updatecategory/:id" element={<UpdateCategory />} />
          <Route path="/admin/complaints" element={<Complaints />} />



        </Route>

        {/* Company Side Layout */}
        <Route path="/company" element={<CompLayout />}>
          <Route index element={<CompHome />} />
          <Route path="/company/addjobs" element={<AddJobs />} />
          <Route path="/company/viewapplication" element={<ViewApplication />} />
          <Route path="/company/addresult" element={<AddResult />} />
          <Route path="/company/manageresults" element={<ManageResults />} />

          <Route path="/company/contactadmin" element={<ContactAdmin/>} />
              <Route path="view-category" element={<ViewCategory />} />









        </Route>





      </Routes>
    </BrowserRouter >
      <ToastContainer />
    </>

  );
}
export default App
