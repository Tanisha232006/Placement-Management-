import { Link } from "react-router-dom"
import CategoryServices from "../../services/CategoryServices"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { AddJobService } from "../../services/AddJobService"

function JobAdd() {
  const [load, setload] = useState(false)

  const [title, setTitle] = useState("")
  const [Email, setEmail] = useState("")
  const [Type, setType] = useState("")
  const [location, setlocation] = useState("")
  const [Requiurement, setRequirement] = useState("")
  const [Experience, setExperience] = useState("")
  const [Deadline, setDeadline] = useState("")
  const [description, setDescription] = useState("")
  const [CompName, setCompName] = useState("");
  const [CompDescription, setCompDescription] = useState("");
  const [Website, setWebsite] = useState("");
  const [Tagline, setTagline] = useState("");
  const [Facebook, setFacebook] = useState("");
  const [Twitter, setTwitter] = useState("");
  const [Linkdin, setLinkdin] = useState("");
  const [Category, setCategory] = useState("");


  const [Data, setData] = useState([])



  const HandleForm = async (e) => {
    e.preventDefault();

    let data = {
      title: title,
      category: Category,
      mail: Email,
      type: Type,
      location: location,
      require: Requiurement,
      experience: Experience,
      description: description,
      deadline: Deadline,
      compName: CompName,
      compDes: CompDescription,
      Web: Website,
      tagline: Tagline,
      Facebook: Facebook,
      Twitter: Twitter,
      Linkdin: Linkdin

    }
    
    let Result = await AddJobService.Add(data)
    if (Result == 1) {
      toast.success("Job Added Successfully")
    } else {
      toast.error("Failed to Add Job")

    }
  };
    
    const FetchData = async () => {
    try {
      const result = await CategoryServices.All();

      console.log(result); 

      if (result) {
        setData(result);
      }
    } catch (error) {
      console.log(error);
    }
  };

 
  useEffect(() => {
    FetchData();
  }, []);

  

  return (
    <>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">Add Job</h1>
              <div className="custom-breadcrumbs">
                <Link to="#">Home</Link> <span className="mx-2 slash">/</span>
                <Link to="#">Job</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>Add Job</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section">
        <form className="p-4 p-md-5 border rounded" method="post" onSubmit={HandleForm}>
          <div className="container">
            <div className="row align-items-center mb-5">
              <div className="col-lg-8 mb-4 mb-lg-0">
                <div className="d-flex align-items-center">
                  <div>
                    <h2>Add Job</h2>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="row">
                  <div className="col-6">
                    <Link to="#" className="btn btn-block btn-light btn-md">
                      <span className="icon-open_in_new mr-2" />
                      Preview
                    </Link>
                  </div>
                  <div className="col-6">
                    <Link to="#" className="btn btn-block btn-primary btn-md">
                      Save Job
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="row mb-5">
              <div className="col-lg-12">

                <h3 className="text-black mb-5 border-bottom pb-2">Job Details</h3>
                <div className="form-group">
                  <label htmlFor="company-website-tw d-block">
                    Upload Featured Image
                  </label>{" "}
                  <br />
                  <label className="btn btn-primary btn-md btn-file">
                    Browse File
                    <input type="file" hidden="" />
                  </label>
                </div>
                <div className="form-group">
                  <label htmlFor="job-title">Job Title <span className=" text-danger"> *</span></label>
                  <input
                    type="text"
                    className="form-control"
                    id="job-title"
                    placeholder="Product Designer"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value)
                    }}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="job-Category">Job Category <span className=" text-danger"> *</span></label>
                  <select
                    className="selectpicker border rounded"
                    id="job-Category"
                    data-style="btn-black"
                    data-width="100%"
                    data-live-search="true"
                    title="Select Job Category"
                 value={Category}
  onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="">---select----</option>
                    {Data.map((item) => (
    <option key={item._id} value={item._id}>
      {item.CategoryName}
    </option>
  ))}
                  </select>


                </div>
                <div className="form-group">
                  <label htmlFor="email">Email <span className=" text-danger"> *</span></label>
                  <input
                    type="text"
                    className="form-control"
                    id="email"
                    placeholder="you@yourdomain.com"
                    value={Email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                    }}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="job-location">Location <span className=" text-danger"> *</span></label>
                  <input
                    type="text"
                    className="form-control"
                    id="job-location"
                    placeholder="e.g. New York"
                    value={location}
                    onChange={(e) => {
                      setlocation(e.target.value)
                    }}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="job-type">Job Type <span className=" text-danger"> *</span></label>
                  <select
                    className="selectpicker border rounded"
                    id="job-type"
                    data-style="btn-black"
                    data-width="100%"
                    data-live-search="true"
                    title="Select Job Type"
                    value={Type}
                    onChange={(e) => {
                      setType(e.target.value)
                    }}
                    required
                  >
                    <option>Part Time</option>
                    <option>Full Time</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="job-requiremnt">Application Requirement<span className=" text-danger"> *</span></label>
                  <input
                    type="text"
                    className="form-control"
                    id="job-requiremnt"
                    placeholder=""
                    value={Requiurement}
                    onChange={(e) => {
                      setRequirement(e.target.value)
                    }}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="experience">Experience <span className=" text-danger"> *</span></label>
                  <select
                    className="selectpicker border rounded"
                    id="experience"
                    data-style="btn-black"
                    data-width="100%"
                    data-live-search="true"
                    title="Experience Required"
                    value={Experience}
                    onChange={(e) => {
                      setExperience(e.target.value)
                    }}
                    required
                  >
                    <option>1-2 Years</option>
                    <option>2-5 Years</option>
                    <option>5-8 Years</option>
                    <option>No Experience Required</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="last-dateToApply">Deadline to Apply For a Job<span className=" text-danger"> *</span></label>
                  <input
                    type="date"
                    className="form-control"
                    id="last-dateToApply"
                    placeholder=""
                    value={Deadline}
                    onChange={(e) => {
                      setDeadline(e.target.value)
                    }}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="job-description">Job Description</label>
                  <div className="editor" id="editor-1">
                    <textarea className=" form-control" rows={12} cols={110} id="" placeholder="Write a Job Description" value={description}
                      onChange={(e) => {
                        setDescription(e.target.value)
                      }}></textarea>
                  </div>
                </div>
                <h3 className="text-black my-5 border-bottom pb-2">
                  Company Details
                </h3>
                <div className="form-group">
                  <label htmlFor="company-name">Company Name <span className=" text-danger"> *</span> </label>
                  <input
                    type="text"
                    className="form-control"
                    id="company-name"
                    placeholder="Company Name"
                    value={CompName}
                    onChange={(e) => {
                      setCompName(e.target.value)
                    }}
                  // required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="company-tagline">Tagline (Optional)</label>
                  <input
                    type="text"
                    className="form-control"
                    id="company-tagline"
                    placeholder="Tagline"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="job-description">
                    Company Description (Optional)
                  </label>
                  <div className="editor" id="editor-2">
                    <textarea className=" form-control" rows={12} cols={110} id="" placeholder="Write a Job Description" value={CompDescription}
                      onChange={(e) => {
                        setCompDescription(e.target.value)
                      }}></textarea>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="company-website">Website (Optional)</label>
                  <input
                    type="text"
                    className="form-control"
                    id="company-website"
                    placeholder="https://"
                    value={Website}
                    onChange={(e) => {
                      setWebsite(e.target.value)
                    }}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="company-website-fb">
                    Facebook Username (Optional)
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="company-website-fb"
                    placeholder="companyname"
                    value={Facebook}
                    onChange={(e) => {
                      setFacebook(e.target.value)
                    }}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="company-website-tw">
                    Twitter Username (Optional)
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="company-website-tw"
                    placeholder="@companyname"
                    value={Twitter}
                    onChange={(e) => {
                      setTwitter(e.target.value)
                    }}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="company-website-tw">
                    Linkedin Username (Optional)
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="company-website-tw"
                    placeholder="companyname"
                    value={Linkdin}
                    onChange={(e) => {
                      setLinkdin(e.target.value)
                    }}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="company-website-tw d-block">Upload Logo</label>{" "}
                  <br />
                  <label className="btn btn-primary btn-md btn-file">
                    Browse File
                    <input type="file" hidden="" />
                  </label>
                </div>

              </div>
            </div>
            <div className="row align-items-center mb-5">
              <div className="col-lg-4 ml-auto">
                <div className="row">
                  <div className="col-6">
                    <Link to="#" className="btn btn-block btn-light btn-md">
                      <span className="icon-open_in_new mr-2" />
                      Preview
                    </Link>
                  </div>
                  <div className="col-6">
                    <button type="submit" className="btn btn-block btn-primary btn-md">
                      Save Job
                    </button>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </form>
      </section>


    </>

  )
}
export default JobAdd