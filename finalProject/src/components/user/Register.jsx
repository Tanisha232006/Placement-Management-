import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Register() {

  // const [fullName, setFullname]=useState("")
  //   const [Email, setEmail]=useState("")
  //   const [password, setPassword]=useState("")
  //   const [confirmPassword, setConfirmPassword]=useState("")
  //   const [gender, setGender]=useState("")

  // const HandleForm = async (e) => {
  //     e.preventDefault()


  //        let data={
  //        fullName:fullname,
  //        email:email,
  //        password:password,
  //        password:password,
  //        gender:gender
  //        }




  //       }
  const [toggle, setToggle] = useState(true)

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
              <h1 className="text-white font-weight-bold">Registration</h1>
              <div className="custom-breadcrumbs">
                <Link to="#">Home</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>Register</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="toggle d-flex justify-content-center align-items-center mt-3">
        <button onClick={()=>{
          setToggle(true)
        }} type='button' className={toggle?'btn btn-primary border-width-2 d-none d-lg-inline-block':'btn btn-outline-primary border-width-2 d-none d-lg-inline-block'}>Student</button>
        <button onClick={()=>{
          setToggle(false)
        }} type='button' className={toggle?'btn btn-outline-primary mx-2 border-width-2 d-none d-lg-inline-block':'btn btn-primary mx-2 border-width-2 d-none d-lg-inline-block'}>Corporation</button>

      </div>
      <section className='site-section'>
        <div className="container">
          <div className="row d-flex justify-content-center">

    {
      toggle?
<div className="col-lg-6 mb-5">
              <h2 className="mb-4">Register as Student</h2>
              {/* <h5 className="mb-4">Peronal Information</h5> */}

              <form action="#" className="p-4 border rounded" >
                <div className="row form-group">
                  <div className="col-md-12 mb-3 mb-md-0">
                    <label className="text-black" htmlFor="fname">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fname"
                      className="form-control"

                      placeholder="Enter Your Full Name"
                    //              value= {Fullname}
                    // onChange={(e)=>{
                    //  setFullname(e.target.value)
                    // }}
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <div className="col-md-12 mb-3 mb-md-0">
                    <label className="text-black" htmlFor="fname">
                      Email
                    </label>
                    <input
                      type="text"
                      id="fname"
                      className="form-control"

                      placeholder="Email address"
                    //               value= {email}
                    // onChange={(e)=>{
                    //  setEmail(e.target.value)
                    // }}
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <div className="col-md-12 mb-3 mb-md-0">
                    <label className="text-black" htmlFor="fname">
                      Password
                    </label>
                    <input
                      type="password"
                      id="fname"
                      className="form-control"
                      placeholder="Password"
                    //              value= {password}
                    // onChange={(e)=>{
                    //  setPassword(e.target.value)
                    // }}
                    />
                  </div>
                </div>

                <div className="row form-group mb-4">
                  <div className="col-md-12 mb-3 mb-md-0">
                    <label className="text-black" htmlFor="fname">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      id="fname"
                      className="form-control"
                      placeholder="Re-type Password"
                    //               value= {confirmPassword}
                    // onChange={(e)=>{
                    //  setConfirmPassword(e.target.value)
                    // }}
                    />
                  </div>
                </div>
                {/* <div className="row form-group">
                         <div className="col-md-12 mb-3 mb-md-0">
                           <label className="text-black" htmlFor="fname">
                             Gender
                           </label>
                           <br/>
                          <label style={{marginRight:"30px"}}>
                           <input
                             type="radio"
                             id="male"
                            name="gender"
                             className="ms-3"
                            value="Male"
                            checked={gender==="Male"}
                //             onChange={(e)=>{
                //  setGender(e.target.value)
                // }}
                            />{" "}Male
</label>
                          <label style={{marginRight:"30px"}}>

                            <input
                             type="radio"
                             id="female"
                            name="gender"
                             className="ms-3"
                            value="Female"
                            value="Male"
                            checked={gender==="Female"}
                            onChange={(e)=>{
                 setGender(e.target.value)
                }}/>{" "}Female
                            </label>
                         </div>
                       </div>
                        */}


                <div className="row form-group">
                  <div className="col-md-12">
                    <input
                      type="submit"
                      value="Register"
                      className="btn px-4 btn-primary text-white"
                    />
                  </div>
                </div>
              </form>
            </div>

            :
<div className="col-lg-6 mb-5">
              <h2 className="mb-4">Register as Company</h2>
              {/* <h5 className="mb-4">Peronal Information</h5> */}

              <form action="#" className="p-4 border rounded" >
                <div className="row form-group">
                  <div className="col-md-12 mb-3 mb-md-0">
                    <label className="text-black" htmlFor="fname">
                      Company name
                    </label>
                    <input
                      type="text"
                      id="fname"
                      className="form-control"

                      placeholder="Enter Your Company Name "
                    //              value= {Fullname}
                    // onChange={(e)=>{
                    //  setFullname(e.target.value)
                    // }}
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <div className="col-md-12 mb-3 mb-md-0">
                    <label className="text-black" htmlFor="fname">
                      Owner Name
                    </label>
                    <input
                      type="text"
                      id="fname"
                      className="form-control"
                      placeholder="Owner"
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <div className="col-md-12 mb-3 mb-md-0">
                    <label className="text-black" htmlFor="fname">
                      Company Mail
                    </label>
                    <input
                      type="text"
                      id="fname"
                      className="form-control"

                      placeholder="Email"
                    //               value= {email}
                    // onChange={(e)=>{
                    //  setEmail(e.target.value)
                    // }}
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <div className="col-md-12 mb-3 mb-md-0">
                    <label className="text-black" htmlFor="fname">
                      Password
                    </label>
                    <input
                      type="password"
                      id="fname"
                      className="form-control"
                      placeholder="Password"
                    //              value= {password}
                    // onChange={(e)=>{
                    //  setPassword(e.target.value)
                    // }}
                    />
                  </div>
                </div>

                <div className="row form-group mb-4">
                  <div className="col-md-12 mb-3 mb-md-0">
                    <label className="text-black" htmlFor="fname">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      id="fname"
                      className="form-control"
                      placeholder="Re-type Password"
                    //               value= {confirmPassword}
                    // onChange={(e)=>{
                    //  setConfirmPassword(e.target.value)
                    // }}
                    />
                  </div>
                </div>

                {/* For Student  */}
                <div className="row form-group">
                  <div className="col-md-12">
                    <input
                      type="submit"
                      value="Register"
                      className="btn px-4 btn-primary text-white"
                    />
                  </div>
                </div>
              </form>
            </div>
    }
            
            
          </div>
        </div>
      </section>

    </>
  )
}

export default Register
