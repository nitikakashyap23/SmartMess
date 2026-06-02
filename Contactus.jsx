import React from 'react'

export const Contactus = () => {
  return (
    <>
          <>
              {/* Banner Area Starts */}
              <section className="banner-area banner-area2 contact-bg text-center">
                  <div className="container">
                      <div className="row">
                          <div className="col-lg-12">
                              <h1>
                                  <i>Contact Us</i>
                              </h1>
                              <p className="pt-2">
                                  <i>
                                    
                                  </i>
                              </p>
                          </div>
                      </div>
                  </div>
              </section>
              {/* Banner Area End */}
              {/* Map Area Starts */}
              <section className="map-area section-padding">
                  <div className="container">
                      <div className="row">
                          <div className="col-lg-12">
                              <div
                                  id="mapBox"
                                  className="mapBox"
                                 
                              ></div>
                          </div>
                      </div>
                  </div>
              </section>
              {/* Map Area End */}
              {/* Contact Form Starts */}
              <section className="contact-form section-padding3">
                  <div className="container">
                      <div className="row">
                          <div className="col-lg-3 mb-5 mb-lg-0">
                              <div className="d-flex">
                                  <div className="into-icon">
                                      <i className="fa fa-home" />
                                  </div>
                                  <div className="info-text">
                                      <h5>California, United States</h5>
                                      <p>Santa monica bullevard</p>
                                  </div>
                              </div>
                              <div className="d-flex">
                                  <div className="into-icon">
                                      <i className="fa fa-phone" />
                                  </div>
                                  <div className="info-text">
                                      <h5>00 (440) 9865 562</h5>
                                      <p>Mon to Fri 9am to 6 pm</p>
                                  </div>
                              </div>
                              <div className="d-flex">
                                  <div className="into-icon">
                                      <i className="fa fa-envelope-o" />
                                  </div>
                                  <div className="info-text">
                                      <h5>support@colorlib.com</h5>
                                      <p>Send us your query anytime!</p>
                                  </div>
                              </div>
                          </div>
                          <div className="col-lg-9">
                              <form action="#">
                                  <div className="left">
                                      <input
                                          type="text"
                                          placeholder="Enter your name"
                                          onfocus="this.placeholder = ''"
                                          onblur="this.placeholder = 'Enter your name'"
                                          required=""
                                      />
                                      <input
                                          type="email"
                                          placeholder="Enter email address"
                                          onfocus="this.placeholder = ''"
                                          onblur="this.placeholder = 'Enter email address'"
                                          required=""
                                      />
                                      <input
                                          type="text"
                                          placeholder="Enter subject"
                                          onfocus="this.placeholder = ''"
                                          onblur="this.placeholder = 'Enter subject'"
                                          required=""
                                      />
                                  </div>
                                  <div className="right">
                                      <textarea
                                          name="message"
                                          cols={20}
                                          rows={7}
                                          placeholder="Enter Message"
                                          onfocus="this.placeholder = ''"
                                          onblur="this.placeholder = 'Enter Message'"
                                          required=""
                                          defaultValue={""}
                                      />
                                  </div>
                                  <button type="submit" className="template-btn">
                                      subscribe now
                                  </button>
                              </form>
                          </div>
                      </div>
                  </div>
              </section>
              {/* Contact Form End */}
          </>

    </>
  )
}
