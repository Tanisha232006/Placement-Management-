import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import ContactServices from "../../services/ContactServices";

const contactService = new ContactServices();

function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      toast.warning("Please fill in all required fields.");
      return;
    }
    setSending(true);
    const ok = await contactService.SendPublicContact({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
    setSending(false);

    if (ok) {
      toast.success("Message sent successfully! Our team will reach out soon.");
      setFirstName("");
      setLastName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } else {
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/hero_1.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">Contact Us</h1>
              <div className="custom-breadcrumbs">
                <Link to="/">Home</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>Contact Us</strong>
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
              <form onSubmit={handleSubmit}>
                <div className="row form-group">
                  <div className="col-md-6 mb-3 mb-md-0">
                    <label className="text-black" htmlFor="fname">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="fname"
                      className="form-control"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="text-black" htmlFor="lname">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lname"
                      className="form-control"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <div className="col-md-12">
                    <label className="text-black" htmlFor="email">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="form-control"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <div className="col-md-12">
                    <label className="text-black" htmlFor="subject">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      className="form-control"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <div className="col-md-12">
                    <label className="text-black" htmlFor="message">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      cols={30}
                      rows={7}
                      className="form-control"
                      placeholder="Write your notes or questions here..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <div className="col-md-12">
                    <button
                      type="submit"
                      disabled={sending}
                      className="btn btn-primary btn-md text-white"
                    >
                      {sending ? "Sending..." : "Send Message"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
            <div className="col-lg-5 ml-auto">
              <div className="p-4 mb-3 bg-white border rounded shadow-sm">
                <p className="mb-0 font-weight-bold">Address</p>
                <p className="mb-4">
                  CT Group of Institutions, Shahpur, Jalandhar, Punjab
                </p>
                <p className="mb-0 font-weight-bold">Phone</p>
                <p className="mb-4">+91 23232 31414</p>
                <p className="mb-0 font-weight-bold">Email Address</p>
                <p className="mb-0">placement@campusconnect.edu</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default Contact;
