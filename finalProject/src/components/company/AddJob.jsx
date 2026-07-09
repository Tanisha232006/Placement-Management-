import { Link } from "react-router-dom"
import CategoryServices from "../../services/CategoryServices"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import AddJobService from "../../services/AddJobService"
import CloudinaryServices from "../../services/CloudinaryServices"

function AddJob() {
  // const [load, setload] = useState(false)
  const [file, setfile] = useState(null)
  const [title, settitle] = useState("")

  const [type, settype] = useState("")
  const [location, setlocation] = useState("")
  const [requirement, setrequirement] = useState("")
  const [experience, setexperience] = useState("")
  const [deadline, setdeadline] = useState("")
  const [description, setdescription] = useState("")

  const [category, setcategory] = useState("");


  const [data, setdata] = useState([])



  const HandleForm = async (e) => {
    e.preventDefault();
    let url = await CloudinaryServices.ImgUpload(file)

    let data = {
      title: title,
      category: category,
      // mail: Email,
      type: type,
      location: location,
      requirement: requirement,
      experience: experience,
      description: description,
      deadline: deadline,
      // compName: CompName,
      // compDes: CompDescription,
      // Web: Website,
      // tagline: Tagline,
      // Facebook: Facebook,
      // Twitter: Twitter,
      // Linkdin: Linkdin,
      file: url
    }

    let Result = await AddJobService.AddJob(data)
    if (Result == 1) {
      toast.success("Job Added Successfully")
    } else {
      toast.error("Failed to Add Job")

    }
  };

  // const FetchData = async () => {
  //   try {
  //     const result = await CategoryServices.All();

  //     console.log(result);


  //     setData(result);

  //   } catch (error) {
  //     console.log(error);
  //   }
  // };


  // useEffect(() => {
  //   FetchData();
  // }, []);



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
                    <input type="file" hidden=""
                      onChange={(e) => {
                        setfile(e.target.files[0])

                      }}
                    />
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
                      settitle(e.target.value)
                    }}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="job-Category">Job Category <span className=" text-danger"> *</span></label>
                  <select
                    className="form-control border rounded"
                    id="job-Category"
                    data-style="btn-black"
                    data-width="100%"
                    data-live-search="true"
                    title="Select Job Category"
                    value={category}
                    onChange={(e) => setcategory(e.target.value)}
                  >
                    <option value="">---select----</option>

                    {data.map((item) => {
                      return <option key={item.id} value={item.id}>
                        {item.CategoryName}
                      </option>
                    })}
                  </select>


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
                    value={type}
                    onChange={(e) => {
                      settype(e.target.value)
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
                    value={requirement}
                    onChange={(e) => {
                      setrequirement(e.target.value)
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
                    value={experience}
                    onChange={(e) => {
                      setexperience(e.target.value)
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
                    value={deadline}
                    onChange={(e) => {
                      setdeadline(e.target.value)
                    }}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="job-description">Job Description</label>
                  <div className="editor" id="editor-1">
                    <textarea className=" form-control" rows={12} cols={110} id="" placeholder="Write a Job Description" value={description}
                      onChange={(e) => {
                        setdescription(e.target.value)
                      }}></textarea>
                  </div>
                </div>


              </div>
            </div>
            <div className="row align-items-center mb-5">
              <div className="col-lg-4 ml-auto">
                <div className="row">
                  {/* <div className="col-6">
                    <Link to="#" className="btn btn-block btn-light btn-md">
                      <span className="icon-open_in_new mr-2" />
                      Preview
                    </Link>
                  </div> */}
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
export default AddJob