import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "./Responsive.css";
// User Components
import Home from "./components/user/Home";
import Userlayout from "./layout/user/Userlayout";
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
import MyResumes from "./components/user/resume-template/MyResumes";
import ViewJobs from "./components/user/apply-job/ViewJobs";
import SavedJobs from "./components/user/SavedJobs";
import MyApplications from "./components/user/MyApplications";
import Results from "./components/user/Results";
import MyProfile from "./layout/user/Profile/MyProfile";
import EditProfile from "./layout/user/Profile/EditProfile";
import Notification from "./components/user/Notification";
import Stats from "./components/user/Stats";

// Admin Components
import Admin_Layout from "./layout/admin/Admin_Layout";
import Admin_Home from "./components/admin/Admin_Home";
import Addcategory from "./components/admin/category-jobs/Addcategory";
import ManageCategory from "./components/admin/category-jobs/ManageCategory";
import ManageJobs from "./components/admin/category-jobs/ManageJobs";
import UpdateCategory from "./components/admin/category-jobs/UpdateCategory";
import Complaints from "./components/admin/complaint-box/Complaints";
import ManageUsers from "./components/admin/ManageUsers";

// Company Components
import CompLayout from "./layout/company/CompLayout";
import CompHome from "./components/company/CompHome";
import ViewApplication from "./components/company/applications/ViewApplication";
import AddResult from "./components/company/results/AddResult";
import ManageResults from "./components/company/results/ManageResults";
import ContactAdmin from "./components/company/ContactAdmin";
import AddJobs from "./components/company/AddJob";
import CompanyManageJobs from "./components/company/CompanyManageJobs";
import ForgotPassword from "./components/user/ForgotPassword";
import CompanyProfile from "./layout/company/Profile/CompanyProfile";
import EditCompanyProfile from "./layout/company/Profile/EditCompanyProfile";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* User Side Layout */}
          <Route path="/" element={<Userlayout />}>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/jobsingle" element={<Jobsingle />} />
            <Route path="/job/:id" element={<Jobsingle />} />
            <Route path="/postjob" element={<Postjob />} />
            <Route path="/joblisting" element={<Joblisting />} />
            <Route path="/services" element={<Services />} />
            <Route path="/servicesingle" element={<Servicesingle />} />
            <Route path="/blogsingle" element={<Blogsingle />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/portfoliosingle" element={<Portfoliosingle />} />
            <Route path="/testimonial" element={<Testimonial />} />
            <Route path="/FAQ" element={<FAQ />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/register" element={<Register />} />
<Route path="/login" element={<Login />} />
<Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/view-jobs" element={<ViewJobs />} />
            <Route path="/jobs/category/:id" element={<ViewJobs />} />
            <Route path="/view-category" element={<ViewCategory />} />
            <Route path="/saved-jobs" element={<SavedJobs />} />
            <Route path="/createresume" element={<CreateResume />} />
            <Route path="/uploadresume" element={<UploadResume />} />
            <Route path="/my-resumes" element={<MyResumes />} />
            <Route path="/myapplications" element={<MyApplications />} />
            <Route path="/results" element={<Results />} />
            <Route path="/profile" element={<MyProfile />} />
            <Route path="/editprofile" element={<EditProfile />} />
            <Route path="/notifications" element={<Notification />} />
            <Route path="/stats" element={<Stats />} />
           
          </Route>

          {/* Standalone Printable / Template Selector Routes */}
          <Route path="/previewresume/:id" element={<PreviewResume />} />
          <Route path="/choosetemplate/:id" element={<ChooseTemplate />} />

          {/* Admin Side Layout */}
          <Route path="/admin" element={<Admin_Layout />}>
            <Route index element={<Admin_Home />} />
            <Route path="/admin/addcategory" element={<Addcategory />} />
            <Route path="/admin/managecategory" element={<ManageCategory />} />
            <Route path="/admin/managejobs" element={<ManageJobs />} />
            <Route path="/admin/addjobs" element={<AddJobs />} />
            <Route path="/admin/updatecategory/:id" element={<UpdateCategory />} />
            <Route path="/admin/users" element={<ManageUsers />} />
            <Route path="/admin/complaints" element={<Complaints />} />
          </Route>

          {/* Company Side Layout */}
          <Route path="/company" element={<CompLayout />}>
            <Route index element={<CompHome />} />
            <Route path="/company/addjobs" element={<AddJobs />} />
            <Route path="/company/addjobs/:categoryId" element={<AddJobs />} />
            <Route path="/company/managejobs" element={<CompanyManageJobs />} />
            <Route path="/company/viewapplication" element={<ViewApplication />} />
            <Route path="/company/addresult" element={<AddResult />} />
            <Route path="/company/manageresults" element={<ManageResults />} />
            <Route path="/company/contactadmin" element={<ContactAdmin />} />
            <Route path="/company/view-category" element={<ViewCategory />} />
<Route path="editprofile" element={<EditCompanyProfile />} />
<Route path="profile" element={<CompanyProfile />} />          </Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  );
}
export default App;
