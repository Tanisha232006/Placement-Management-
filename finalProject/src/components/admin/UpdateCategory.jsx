import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import CategoryServices from "../../services/CategoryServices"
import { toast } from "react-toastify"
import CloudinaryServices from "../../services/CloudinaryServices"

 
function UpdateCategory(){
    const [load, setload] = useState(false)

  const [name, setname]=useState("")
  const [description, setDescription]=useState("")
  const[image,setimage]=useState(null)
  const[imageUrl,setimageUrl]=useState(

  )
const nav=useNavigate()

const{id}=useParams()

useEffect(()=>{
fetchData()
},[])

const fetchData=async()=>{
    const data=await CategoryServices.single(id)
    console.log(data)
    setname(data.CategoryName)
    setDescription(data.Description)
     setimageUrl(data.image)
       
}



       const HandleForm= async (e)=>{
       e.preventDefault()


       
        let url=imageUrl
        

        if(!!image){
             url = await CloudinaryServices.ImgUpload(image)
        }
       let data={
      name:name,
        description:description,
image:url
       }
      
 

        let Res= await CategoryServices.Update(data,id)
        console.log(Res)
        if(Res==1){
            toast.success("Category Updated Successfully")
            nav("/admin/managecategory")
        }else{
            toast.error("Failed to Update Category")

        }



     }
   
      

    return(

        <>

 <section
    className="section-hero overlay inner-page bg-image"
    style={{ backgroundImage: 'url("images/hero_1.jpg")' }}
    id="home-section"
  >
    <div className="container">
      <div className="row">
        <div className="col-md-7">
          <h1 className="text-white font-weight-bold">Update Category</h1>
          <div className="custom-breadcrumbs">
            <Link to="#">Home</Link> <span className="mx-2 slash">/</span>
            <span className="text-white">
              <strong>Update Category</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section className="site-section" id="next-section">
  
    <div className="container">
          
      <div className="row justify-content-center">
        <div className="col-lg-6 mb-5 mb-lg-0">
          <form action="#" 
          onSubmit={HandleForm}
          className="" >
            <div className="row form-group">
              {/* <div className="col-md-6 mb-3 mb-md-0">
                <label className="text-black" htmlFor="fname">
                  First Name
                </label>
                <input type="text" id="fname" className="form-control" />
              </div> */}
              {/* <div className="col-md-6">
                <label className="text-black" htmlFor="lname">
                  Last Name
                </label>
                <input type="text" id="lname" className="form-control" />
              </div> */}
            </div>
            <div className="row form-group">
              <div className="col-md-12">
                <label className="text-black" htmlFor="category">
                  Category 
                </label>
                <input 
                type="text" id="category" className="form-control"
                value= {name}
                onChange={(e)=>{
                 setname(e.target.value)
                }}
                
                />
              </div>
            </div>
            {/* <div className="row form-group">
              <div className="col-md-12">
                <label className="text-black" htmlFor="subject">
                  Subject
                </label>
                <input type="subject" id="subject" className="form-control" />
              </div>
            </div> */}
            <div className="row form-group">
              <div className="col-md-12">
                <label className="text-black" htmlFor="description">
                  Description
                </label>
                <input
                type="text"
                  name="message"
                  id="message"
                  cols={30}
                  rows={7}
                  className="form-control"
                  placeholder="Write Description of added Category"
                  
                  
                  value= {description}
                onChange={(e)=>{
                 setDescription(e.target.value)}}
                />
              </div>
            </div>

            <div className="col-md-12">
                              <div className="form-group">
                                <label className="label" htmlFor="email">
                                  Image
                                </label>
                                <input
                                  type="file"
                                  className="form-control"
                                
                                  onChange={(e) => {
                                    setimage(e.target.files[0])
                                  }}

                                  name="email"
                                  id="email"
                                  placeholder="Description"
                                />
                              </div>
                            </div>

          
            <div className="row form-group">
              <div className="col-md-12">
                <input
                  type="submit"
                  value="Update Category"
                  className="btn btn-primary btn-md text-white"
                    
                
                />
              </div>
            </div>
          </form>
        </div>
        {/* <div className="col-lg-5 ml-auto">
          <div className="p-4 mb-3 bg-white">
            <p className="mb-0 font-weight-bold">Address</p>
            <p className="mb-4">
              203 Fake St. Mountain View, San Francisco, California, USA
            </p>
            <p className="mb-0 font-weight-bold">Phone</p>
            <p className="mb-4">
              <Link to="#">+1 232 3235 324</Link>
            </p>
            <p className="mb-0 font-weight-bold">Email Address</p>
            <p className="mb-0">
              <Link to="#">youremail@domain.com</Link>
            </p>
          </div>
        </div> */}
      </div>
    </div>
  </section>
  {/* <section className="site-section bg-light">
    <div className="container">
      <div className="row mb-5">
        <div className="col-12 text-center" data-aos="fade">
          <h2 className="section-title mb-3">Happy Candidates Says</h2>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-6">
          <div className="block__87154 bg-white rounded">
            <blockquote>
              <p>
                “Ipsum harum assumenda in eum vel eveniet numquam cumque vero
                vitae enim cupiditate deserunt eligendi officia modi
                consectetur. Expedita tempora quos nobis earum hic ex asperiores
                quisquam optio nostrum sit”
              </p>
            </blockquote>
            <div className="block__91147 d-flex align-items-center">
              <figure className="mr-4">
                <img
                  src="images/person_1.jpg"
                  alt="Image"
                  className="img-fluid"
                />
              </figure>
              <div>
                <h3>Elisabeth Smith</h3>
                <span className="position">Creative Director</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="block__87154 bg-white rounded">
            <blockquote>
              <p>
                “Ipsum harum assumenda in eum vel eveniet numquam, cumque vero
                vitae enim cupiditate deserunt eligendi officia modi
                consectetur. Expedita tempora quos nobis earum hic ex asperiores
                quisquam optio nostrum sit”
              </p>
            </blockquote>
            <div className="block__91147 d-flex align-items-center">
              <figure className="mr-4">
                <img
                  src="images/person_2.jpg"
                  alt="Image"
                  className="img-fluid"
                />
              </figure>
              <div>
                <h3>Chris Peter</h3>
                <span className="position">Web Designer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section> */}
</>

    
    )
}
export default UpdateCategory