import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import { toast } from 'react-toastify'
import ContactServices  from '../../services/ContactServices'
const contactServices = new ContactServices();



function ContactAdmin() {

  const[Name, setName]= useState("")
  const[Domain, setDomain]= useState("")
  const[Subject, setSubject]= useState("")
  const[Message, SetMessage]= useState("")

  const HandleForm = async(el)=>{
    el.preventDefault();
    let data={
      OrganizationName: Name,
      Domain: Domain,
      Subject: Subject,
      Message: Message
    }
    let Result= await contactServices.Send(data)
            if(Result==1){
                toast.success("Message send Successfully")

                setName('')
                setDomain('')
                setSubject('')
                SetMessage('')
            }else{
                toast.error("Failed to Send Message ")
    
            }

  }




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
          <h1 className="text-white font-weight-bold">Contact Admin</h1>
          <div className="custom-breadcrumbs">
            <Link to="#">Home</Link> <span className="mx-2 slash">/</span>
            <span className="text-white">
              <strong>Contact Admin</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section className="site-section" id="next-section">
    <div className="container">
      <div className="row">
        <div className="col-lg-6 mb-5 mb-lg-0">
          <form action="#" className="" onSubmit={HandleForm}>
            <div className="row form-group">
              <div className="col-md-12 mb-3 mb-md-0">
                <label className="text-black" htmlFor="fname">
                  Organization Name
                </label>
                <input type="text" id="fname" className="form-control" 
                value={Name}
                onChange={(el)=>{
                  setName(el.target.value)
                }}
                />
              </div>
              {/* <div className="col-md-6">
                <label className="text-black" htmlFor="lname">
                  Last Name
                </label>
                <input type="text" id="lname" className="form-control" />
              </div> */}
            </div>
            <div className="row form-group">
              <div className="col-md-12">
                <label className="text-black" htmlFor="email">
                  Domain Name 
                </label>
                <input type="email" id="email" className="form-control" value={Domain} onChange={(el)=>{
                  setDomain(el.target.value)
                }}/>
              </div>
            </div>
            <div className="row form-group">
              <div className="col-md-12">
                <label className="text-black" htmlFor="subject">
                  Subject
                </label>
                <input type="subject" id="subject" className="form-control" 
                value={Subject}
                onChange={(el)=>{
                  setSubject(el.target.value)
                }}/>
              </div>
            </div>
            <div className="row form-group">
              <div className="col-md-12">
                <label className="text-black" htmlFor="message">
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  cols={30}
                  rows={7}
                  className="form-control"
                  placeholder="Write your notes or questions here..."
                  defaultValue={""}
                  value={Message}
                  onChange={(el)=>{
                  SetMessage(el.target.value)
                }}
                />
              </div>
            </div>
            <div className="row form-group">
              <div className="col-md-12">
                <input
                  type="submit"
                  defaultValue="Send Message"
                  className="btn btn-primary btn-md text-white"
                />
              </div>
            </div>
          </form>
        </div>
        <div className="col-lg-5 ml-auto">
          <div className="p-4 mb-3 bg-white">
            <p className="mb-0 font-weight-bold">Address</p>
            <p className="mb-4">
              CT Group of Institutions, Shahpur (Jalandhar)
            </p>
            <p className="mb-0 font-weight-bold">Phone</p>
            <p className="mb-4">
              <Link to="#">+91 2323231414</Link>
            </p>
            <p className="mb-0 font-weight-bold">Email Address</p>
            <p className="mb-0">
              <Link to="#">youremail@domain.com</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section className="site-section bg-light">
    <div className="container">
      <div className="row mb-5">
        <div className="col-12 text-center" data-aos="fade">
          <h2 className="section-title mb-3">Thanks</h2>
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
  </section>
    </>
  )
}

export default ContactAdmin
