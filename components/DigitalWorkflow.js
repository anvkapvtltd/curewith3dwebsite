import React from "react";

const workflowSteps = [
  {
    title: "Image Acquisition",
    description: "We receive high-resolution CT scans in DICOM format.",
  },
  {
    title: "3D Anatomical Segmentation",
    description:
      "Using advanced medical software, our engineers convert scan data into a detailed 3D anatomical model of the region of interest.",
  },
  {
    title: "Virtual Surgical Planning",
    description:
      "Segmented data is presented to the surgeon, who defines the surgical plan, resections, alignments, and reconstruction goals.",
  },
  {
    title: "Patient-Specific Guides & Implant Design",
    description:
      "Using medical-grade CAD software, we design patient-specific guides and implants for precise osteotomy and to mimic natural anatomy.",
  },
  {
    title: "Surgeon Approval",
    description:
      "The surgeon reviews and approves the design before the guides and implants are manufactured.",
  },
  {
    title: "Additive Manufacturing",
    description:
      "We manufacture models, guides, and implants using precision 3D printing technologies.",
  },
  {
    title: "Post-Processing",
    description:
      "Implants undergo surface finishing and final quality assessment checks.",
  },
  {
    title: "Delivery & Surgical Support",
    description:
      "The implant is delivered ready for sterilization, along with surgical guides and models, if required.",
  },
];

export default function DigitalWorkflow() {
  return (

    <section class="px-xl-4 px-2 pb-40 background2">
      <div class="container-fluid">
        <div>
          <div class="row colspacex">

            <div class="pbmit-heading-subheading pt-40 mb-10 animation-style2 text-center">
              <h2 class="pbmit-title">Curewith3D’s Digital Workflow </h2>
              <p>Our streamlined digital workflow ensures accuracy, transparency, and collaboration.</p>
            </div>

            <div className="col-sm-3">
              <article class="pbmit-miconheading-style-7 swiper-slide">
                <div class="pbmit-ihbox-style-7">
                  <div class="pbmit-ihbox-box">
                    <div class="pbmit-icon-wrapper d-flex align-items-center">
                      <div class="pbmit-ihbox-icon">
                        <div class="pbmit-ihbox-icon-wrapper pbmit-icon-type-icon">
                          <img src="/images/icon/acquisition.png" alt="icon" style={{ width: "50px" }} />
                        </div>
                      </div>
                      <h2 class="pbmit-element-title">
                        Image Acquisition
                      </h2>
                    </div>
                    <div class="pbmit-content-wrapper">
                      <div class="pbmit-heading-desc">We receive high-resolution CT scans in DICOM format.</div>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            <div className="col-sm-3">
              <article class="pbmit-miconheading-style-7 swiper-slide">
                <div class="pbmit-ihbox-style-7">
                  <div class="pbmit-ihbox-box">
                    <div class="pbmit-icon-wrapper d-flex align-items-center">
                      <div class="pbmit-ihbox-icon">
                        <div class="pbmit-ihbox-icon-wrapper pbmit-icon-type-icon">
                          <img src="/images/icon/acquisition.png" alt="icon" style={{ width: "50px" }} />
                        </div>
                      </div>
                      <h2 class="pbmit-element-title">
                        3D Anatomical Segmentation
                      </h2>
                    </div>
                    <div class="pbmit-content-wrapper">
                      <div class="pbmit-heading-desc">Using advanced medical software, our engineers convert scan data into a detailed 3D anatomical model of the region of interest.</div>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            <div className="col-sm-3">
              <article class="pbmit-miconheading-style-7 swiper-slide">
                <div class="pbmit-ihbox-style-7">
                  <div class="pbmit-ihbox-box">
                    <div class="pbmit-icon-wrapper d-flex align-items-center">
                      <div class="pbmit-ihbox-icon">
                        <div class="pbmit-ihbox-icon-wrapper pbmit-icon-type-icon">
                          <img src="/images/icon/acquisition.png" alt="icon" style={{ width: "50px" }} />
                        </div>
                      </div>
                      <h2 class="pbmit-element-title">
                        Virtual Surgical Planning
                      </h2>
                    </div>
                    <div class="pbmit-content-wrapper">
                      <div class="pbmit-heading-desc">Segment data is presented to the surgeon, based on which surgical planning, resections, alignments, and reconstruction goals are defined.</div>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            <div className="col-sm-3">
              <article class="pbmit-miconheading-style-7 swiper-slide">
                <div class="pbmit-ihbox-style-7">
                  <div class="pbmit-ihbox-box">
                    <div class="pbmit-icon-wrapper d-flex align-items-center">
                      <div class="pbmit-ihbox-icon">
                        <div class="pbmit-ihbox-icon-wrapper pbmit-icon-type-icon">
                          <img src="/images/icon/acquisition.png" alt="icon" style={{ width: "50px" }} />
                        </div>
                      </div>
                      <h2 class="pbmit-element-title">
                        Patient-Specific Guides & Implant Design
                      </h2>
                    </div>
                    <div class="pbmit-content-wrapper">
                      <div class="pbmit-heading-desc">Using advanced CAD software, used for medical application, we design patient-specific guides and implant for precise osteotomy and mimic natural anatomy.</div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-sm-3">
              <article class="pbmit-miconheading-style-7 swiper-slide">
                <div class="pbmit-ihbox-style-7">
                  <div class="pbmit-ihbox-box">
                    <div class="pbmit-icon-wrapper d-flex align-items-center">
                      <div class="pbmit-ihbox-icon">
                        <div class="pbmit-ihbox-icon-wrapper pbmit-icon-type-icon">
                          <img src="/images/icon/acquisition.png" alt="icon" style={{ width: "50px" }} />
                        </div>
                      </div>
                      <h2 class="pbmit-element-title">
                        Surgeon Approval
                      </h2>
                    </div>
                    <div class="pbmit-content-wrapper">
                      <div class="pbmit-heading-desc">The surgeon reviews and approves the design before manufacturing of guides and implants.</div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-sm-3">
              <article class="pbmit-miconheading-style-7 swiper-slide">
                <div class="pbmit-ihbox-style-7">
                  <div class="pbmit-ihbox-box">
                    <div class="pbmit-icon-wrapper d-flex align-items-center">
                      <div class="pbmit-ihbox-icon">
                        <div class="pbmit-ihbox-icon-wrapper pbmit-icon-type-icon">
                          <img src="/images/icon/acquisition.png" alt="icon" style={{ width: "50px" }} />
                        </div>
                      </div>
                      <h2 class="pbmit-element-title">
                        Additive Manufacturing
                      </h2>
                    </div>
                    <div class="pbmit-content-wrapper">
                      <div class="pbmit-heading-desc">We manufacture the model, guides, and implant using precision 3D printing technologies.</div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-sm-3">
              <article class="pbmit-miconheading-style-7 swiper-slide">
                <div class="pbmit-ihbox-style-7">
                  <div class="pbmit-ihbox-box">
                    <div class="pbmit-icon-wrapper d-flex align-items-center">
                      <div class="pbmit-ihbox-icon">
                        <div class="pbmit-ihbox-icon-wrapper pbmit-icon-type-icon">
                          <img src="/images/icon/acquisition.png" alt="icon" style={{ width: "50px" }} />
                        </div>
                      </div>
                      <h2 class="pbmit-element-title">
                        Post-Processing
                      </h2>
                    </div>
                    <div class="pbmit-content-wrapper">
                      <div class="pbmit-heading-desc">Implants undergo surface finishing and final quality assessment checks.</div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-sm-3">
              <article class="pbmit-miconheading-style-7 swiper-slide">
                <div class="pbmit-ihbox-style-7">
                  <div class="pbmit-ihbox-box">
                    <div class="pbmit-icon-wrapper d-flex align-items-center">
                      <div class="pbmit-ihbox-icon">
                        <div class="pbmit-ihbox-icon-wrapper pbmit-icon-type-icon">
                          <img src="/images/icon/acquisition.png" alt="icon" style={{ width: "50px" }} />
                        </div>
                      </div>
                      <h2 class="pbmit-element-title">
                        Delivery & Surgical Support
                      </h2>
                    </div>
                    <div class="pbmit-content-wrapper">
                      <div class="pbmit-heading-desc">The implant is delivered ready for sterilization, along with surgical guides and models, if required.</div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-sm-12 text-center">This collaborative digital ecosystem reduces uncertainty and enhances surgical confidence. </div>

          </div>
        </div>
      </div>
    </section>
  );
}
