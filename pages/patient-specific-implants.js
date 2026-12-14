import Head from "next/head";
import React, { useState } from "react";
import Marquee from "react-fast-marquee";
import CountUp, { useCountUp } from 'react-countup';
import { TypeAnimation } from 'react-type-animation';


export default function Home() {

	const [openFaq, setOpenFaq] = useState(0);

	const faqs = [
		{ q: "What is a patient-specific implant?", a: "A patient-specific implant is a custom-designed 3D-printed implant created using a patient’s imaging data to ensure an exact anatomical fit." },
		{ q: "How long does it take to design a PSI?", a: "Design approval typically takes 10 to 15 working days after receiving high-quality imaging data." },
		{ q: "Are 3D printed medical implants safe? ", a: "Yes. When manufactured under regulated standards using biocompatible materials, 3D printed medical implants are safe and widely used in advanced surgical centers." },
		{ q: "What materials are used?", a: "Common materials include medical-grade titanium and PEEK, selected based on clinical requirements." },
		{ q: "Are patient-specific implants durable?", a: "Yes. Titanium implants offer long-term durability and excellent osseointegration." },
		{ q: "When are custom implants recommended?", a: "They are recommended in complex trauma, oncology resections, congenital deformities, and revision surgeries." },
		// { q: "Which surgical specialties commonly use patient-specific implants?", a: "Patient-specific implants are widely used in orthopedics, neurosurgery, cranio-maxillofacial (CMF) surgery, oncology, trauma, plastic and reconstructive surgery, and revision procedures where precise anatomical reconstruction is essential." },
		// { q: "What imaging is required to design a patient-specific implant?", a: "High-resolution CT scans are most commonly used to design patient-specific implants. In selected cases, MRI data may also be incorporated to assist with surgical planning and anatomical assessment." },
		// { q: "Can patient-specific implants be used together with surgical guides?", a: "Yes. Patient-specific implants are often designed alongside patient-specific surgical guides and Virtual Surgical Planning (VSP) to improve implant positioning, surgical accuracy, and overall workflow efficiency." },
	];

	const workflowSteps = [
		{ title: "Image Acquisition", description: "We receive high-resolution CT scans in DICOM format." },
		{ title: "3D Anatomical Segmentation", description: "Using advanced medical software, our engineers convert scan data into a detailed 3D anatomical model of the region of interest." },
		{ title: "Virtual Surgical Planning", description: "Segment data is presented to the surgeon, based on which surgical planning, resections, alignments, and reconstruction goals are defined." },
		{ title: "Patient-Specific Guides & Implant Design", description: "Using advanced CAD software, used for medical application, we design patient-specific guides and implant for precise osteotomy and mimic natural anatomy." },
		{ title: "Surgeon Approval", description: "The surgeon reviews and approves the design before manufacturing of guides and implants." },
		{ title: "Additive Manufacturing", description: "We manufacture the model, guides, and implant using precision 3D printing technologies." },
		{ title: "Post-Processing", description: "Implants undergo surface finishing and final quality assessment checks." },
		{ title: "Delivery & Surgical Support", description: "The implant is delivered ready for sterilization, along with surgical guides and models, if required." },
	];


	const registerUser = async event => {
		event.preventDefault()

		document.getElementById("submitbuttonform").value = "Submitting form...."

		const xhttp = new XMLHttpRequest();
		xhttp.onload = function () {
			// console.log(this.responseText.status);
		}
		xhttp.open("Post", 'https://wordpress-1457894-6050110.cloudwaysapps.com/wp-json/contact-form-7/v1/contact-forms/437/feedback');
		xhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded;");
		xhttp.onreadystatechange = function () {
			if (xhttp.readyState == 4) {
				var res = JSON.parse(xhttp.responseText);
				console.log(res)
				if (res.status == "mail_sent") {
					document.getElementById("contactForm").reset();

					document.getElementById("showlabel").innerHTML = "Your submission has been received and we will contact you soon";

					document.getElementById("showlabel").style.display = "block";
					window.setTimeout(function () {
						window.location.href = "/thankyou"
					}, 10);

				} else {
					document.getElementById("showlabel").innerHTML = "There was a problem with the request.";
					document.getElementById("showlabel").style.display = "block";

				}
			}
		};
		xhttp.send("your-name=" + event.target.name.value +
			"&your-email=" + event.target.email.value +
			"&phoneno=" + event.target.phone.value +
			"&service=" + event.target.service.value +
			"&your-message=" + event.target.message.value)

	}

	useCountUp({
		ref: 'counter',
		end: 1234567,
		enableScrollSpy: true,
		scrollSpyDelay: 1000,
	});

	var settings = {
		dots: true,

		infinite: true,
		speed: 500,
		slidesToShow: 4,
		slidesToScroll: 1,
		initialSlide: 0,
		responsive: [
			{
				breakpoint: 1024,
				settings: {
					slidesToShow: 4,
					slidesToScroll: 1,
					infinite: true,
					dots: true
				}
			},
			{
				breakpoint: 600,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					initialSlide: 2
				}
			},
			{
				breakpoint: 480,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1
				}
			}
		]
	};


	return (
		<>
			<Head>
				<title>Patient-Specific Implants for 3D-Printed Orthopedic Surgery | Curewith3D</title>
				<meta name="description" content="Curewith3D offers patient-specific implants for 3D-printed orthopedic surgery, combining advanced 3D planning, customised implant design, and precision manufacturing for better surgical outcomes." />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<link rel="icon" href="/favicon.ico" />
				<link rel="stylesheet" type="text/css" charset="UTF-8" href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.css" />
				<link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick-theme.min.css" />
				<script type="application/ld+json"
					dangerouslySetInnerHTML={
						{
							__html: `
							{
  "@context": "https://schema.org",
  "@graph": [

    {
      "@type": "Service",
      "@id": "https://www.curewith3d.com/patient-specific-implants#service",
      "name": "Patient Specific Implants",
      "url": "https://www.curewith3d.com/patient-specific-implants",
      "serviceType": "Patient-Specific 3D Printed Implants",
      "description": "Curewith3D is a trusted manufacturer of patient-specific implants and orthopaedic plates, delivering customized 3D solutions for precise reconstruction and trauma care.",
      "provider": {
        "@id": "https://www.curewith3d.com/#organization"
      },
      "areaServed": {
        "@type": "Country",
        "name": "India"
      },
      "availableChannel": {
        "@type": "ServiceChannel",
        "serviceUrl": "https://www.curewith3d.com/patient-specific-implants"
      }
    },

    {
      "@type": "MedicalProcedure",
      "@id": "https://www.curewith3d.com/patient-specific-implants#procedure",
      "name": "Patient-Specific Implant Planning and Reconstruction",
      "description": "Curewith3D is a trusted manufacturer of patient-specific implants and orthopaedic plates, delivering customized 3D solutions for precise reconstruction and trauma care.",
      "howPerformed": "Patient CT or MRI scans are converted into a precise 3D anatomical model. Biomedical engineers collaborate with surgeons to virtually design the implant. After clinical approval, the implant is manufactured using medical-grade 3D printing technology and prepared for surgical implantation.",
      "bodyLocation": "Cranium, Mandible, Maxilla, Pelvis, Spine, Tibia, Talus and other patient-specific anatomical structures"
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.curewith3d.com/patient-specific-implants#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.curewith3d.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Patient Specific Implants",
          "item": "https://www.curewith3d.com/patient-specific-implants"
        }
      ]
    }

  ]
}

							`}
					}
				/>
			</Head>

			<div class="patient-specific-implants">
				<div class="container">
					<div class="pbmit-title-bar-content">
						<div class="pbmit-title-bar-content-inner">
							<div class="pbmit-tbar">
								<div class="pbmit-tbar-inner container">
									<h1 class="pbmit-tbar-title">
										<TypeAnimation

											sequence={[
												100,
												'Patient Specific Implants',
												800,
											]}
											speed={10}
											deletionSpeed={5}
											repeat={Infinity}
										/>
									</h1>
								</div>
							</div>
							<div class="pbmit-breadcrumb">
								<div class="pbmit-breadcrumb-inner">
									<span>
										<a title="" href="/" class="home"><span>Curewith3D</span></a>
									</span>
									<span class="sep">
										<i class="pbmit-base-icon-angle-right"></i>
									</span>
									<span>
										<a title="" href="#" class="home"><span>Services</span></a>
									</span>
									<span class="sep">
										<i class="pbmit-base-icon-angle-right"></i>
									</span>
									<span><span class="post-root post post-post current-item">Patient Specific Implants</span></span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div class="page-content" id="page">

				<section class="about-us-section-one fadeIn animated pb-10 pt-60 ">
					<div class="container">
						<div class="row g-0">
							<div class="col-md-12 col-xl-6">
								<div class="about-us-one-left-box personalized-precision">
									<div class="ihbox-style-area">

									</div>
								</div>
							</div>
							<div class="col-md-12 col-xl-6">
								<div class="about-us-one-right-box pbmit-bg-color-global serviceboxm">
									<div class="pbmit-heading-subheading animation-style5">

										<h4 class="small-title">Personalized Precision. Better Outcomes.</h4>
									</div>
									{/* <p class="pbmit-text">
										You want every procedure to feel well-planned, accurate, and predictable. With patient-specific implants, you move closer to that level of precision. At CureWith3D, you get implants that are engineered to fit your patient’s exact anatomy, without any compromise. Every curve, angle, and contour is crafted based on high-resolution CT/MRI data, giving you an implant that feels as natural as the body it supports. Using advanced medical imaging combined with next-gen 3D printing, we design and manufacture customized surgical implants that elevate your workflow. You gain improved alignment, better intraoperative clarity, and a smoother surgical process, helping you operate with confidence from incision to closure. From 3D dental implants and spine reconstruction systems, our implant solutions are designed to meet the most complex clinical demands, with confidence and clarity.
									</p> */}
									<p class="pbmit-text">
										At Curewith3D, we design and manufacture patient-specific implants (PSIs) that match each individual's exact anatomy. Using advanced 3D printing, virtual surgical planning, and additive manufacturing technologies, our customized implants reduce surgery time, enhance surgical precision, and improve clinical outcomes.
									</p>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* What You Gain with CureWith3D Implants: */}
				<section className="background">
					<div class="container borderradius">
						<div class="about-three-bg pt-30 pb-30">
							<div class="row g-0 align-items-center">
								<div class="col-md-12 col-xl-6">
									<div class="video-box pr-30">
										<img src="/images/main/service/What-You-Gain-with-CureWith3D-Implants.webp" class="img-fluid w-100 imgreduis20" alt="Brain Anatomy Model" />
									</div>
								</div>
								<div class="col-md-12 col-xl-6">
									<div class="about-three-content">
										<div class="pbmit-heading-subheading animation-style2 mb-10">

											<h2 class="pbmit-title">What You Gain with CureWith3D Implants:</h2>
											<ul class="list-group ajrt">
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Exact anatomical fit based on patient implants
												</li>
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Accurate implant alignment and positioning
												</li>
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Reduced intraoperative adjustments
												</li>
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Greater surgical clarity and predictability
												</li>
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Streamlined workflow from planning to closure
												</li>

											</ul>
											<p>We combine engineering excellence with medical expertise to deliver implants that are not just replacements but anatomical restorations.</p>
										</div>

									</div>
								</div>
							</div>
						</div>
					</div>
				</section>


				<section className="mb-30 mt-50">
					<div class="container pbmit-bg-color-white borderradius">
						<div class="about-three-bg pt-30 pb-30">
							<div class="row g-0 align-items-center">
								<div class="col-md-12 col-xl-6">
									<div class="video-box pt-20 pb-20 pl-30 pr-60">
										<img src="images/main/service/What-Are-Patient.jpg" class="img-fluid w-100 imgreduis20" alt="Brain Anatomy Model" />
									</div>
								</div>
								<div class="col-md-12 col-xl-6">
									<div class="about-three-content">
										<div class="pbmit-heading-subheading animation-style2 mb-10">
											<h2 class="pbmit-title">What are Patient-Specific Implants? </h2>
											<p>
												Patient-specific implants are custom-designed 3D-printed medical implants created using a patient’s CT data. Unlike standard off-the-shelf implants, these are generally engineered to fit the patient’s unique anatomy precisely. They are manufactured in predetermined sizes and accommodate broad range of patient anatomies.

											</p>
											<h4>The process involves:</h4>

											<ul class="list-group ajrt">
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Converting DICOM imaging data into 3D anatomical models
												</li>
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Virtual surgical planning
												</li>
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Patient-specific implant design
												</li>
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													3D printing using medical-grade materials and printers
												</li>
												<h4>Key advantages of patient-specific implants:</h4>

												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Exact anatomical fit
												</li>
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Lower risk of implant-related complications
												</li>
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Reduced operating time
												</li>

												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Faster patient recovery and rehabilitation
												</li>
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Improved functional and aesthetic outcomes
												</li>
											</ul>
										</div>

									</div>
								</div>
							</div>
						</div>
					</div>
				</section>


				{/* Curewith3D's Workflow: From Imaging to Implantation */}
				<section className="section-lg pt-50 pb-50">
					<div className="container">
						<div className="pbmit-heading-subheading text-center animation-style2 mb-10">
							<h2 className="pbmit-title">Curewith3D&apos;s Workflow: From Imaging to Implantation</h2>
						</div>
						<p className="text-center mb-40">Our streamlined digital workflow ensures accuracy, transparency, and collaboration.</p>

						<div className="row g-4">
							{workflowSteps.map((step, i) => (
								<div className="col-md-6 col-lg-3" key={i}>
									<div className="innerbox h-100">
										<div className="pbmit-fid-icon-wrapper">
											<span className="pbmit-number">{String(i + 1).padStart(2, "0")}</span>
										</div>
										<h5>{step.title}</h5>
										<p>{step.description}</p>
									</div>
								</div>
							))}
						</div>
						<p className="text-center mt-30"><strong>This collaborative digital ecosystem reduces uncertainty and enhances surgical confidence.</strong></p>
					</div>
				</section>


				{/* Advanced Technology & Materials */}
				<section className="background2">
					<div class="container borderradius">
						<div class="about-three-bg pt-30 pb-30">
							<div class="row g-0 align-items-center">
								<div class="col-md-12 col-xl-6">
									<div class="about-three-content">
										<div class="pbmit-heading-subheading animation-style2 mb-10">
											<h2>Advanced Technology & Materials</h2>
											<p className="text-justify">
												At Curewith3D, we use cutting-edge medical engineering technologies.
											</p>
											<h3 className="mt-20 mb-15">Materials</h3>
											<div className="row g-2">
												<div className="col-12">
													<div className="pbmit-bg-color-white border rounded p-3">
														<h5 className="mb-1">Medical-grade Titanium (Ti-6Al-4V)</h5>
														<p className="mb-0">Exceptional strength, promotes osseointegration, and is ideal for load-bearing areas.</p>
													</div>
												</div>
												<div className="col-12">
													<div className="pbmit-bg-color-white border rounded p-3">
														<h5 className="mb-1">PEEK (Polyether Ether Ketone)</h5>
														<p className="mb-0">Lightweight and radiolucent, with an elastic modulus closer to bone.</p>
													</div>
												</div>
												<div className="col-12">
													<div className="pbmit-bg-color-white border rounded p-3">
														<h5 className="mb-1">PEKK (Poly Ether Ketone Ketone)</h5>
														<p className="mb-0">Lightweight and highly durable.</p>
													</div>
												</div>
											</div>
											<p className="mt-20 mb-0">
												<strong>Every implant undergoes structural validation before approval.</strong>
											</p>
										</div>

									</div>
								</div>

								<div class="col-md-12 col-xl-6">
									<div class="video-box pr-30">
										<img src="/images/main/service/Advanced-Technology-&-Materials.webp" class="img-fluid w-100 imgreduis20" alt="Brain Anatomy Model" />
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>


				{/* <section class="section-mdb pb-30 pt-30">
					<div class="container-fluid">
						<div class="swiper-slider marquee">
							<Marquee>
								<div class="swiper-wrapper">
									<article class="pbmit-marquee-effect-style-1 swiper-slide">
										<div class="pbmit-tag-wrapper">
											<h2 class="pbmit-element-title" data-text="3D Surgical Models">
												3D Surgical Models
											</h2>
										</div>
									</article>
									<article class="pbmit-marquee-effect-style-1 swiper-slide">
										<div class="pbmit-tag-wrapper">
											<h2 class="pbmit-element-title" data-text="Patient Specific Implants">
												Patient Specific Implants
											</h2>
										</div>
									</article>
									<article class="pbmit-marquee-effect-style-1 swiper-slide">
										<div class="pbmit-tag-wrapper">
											<h2 class="pbmit-element-title" data-text="Custom 3D Printed Surgical Guides">
												Custom 3D Printed Surgical Guides
											</h2>
										</div>
									</article>

								</div>
							</Marquee>
						</div>
					</div>
				</section> */}

				<section class="site-content service-details pb-10 pt-10">
					<div class="container">
						<div class="row">
							<div class="col-md-12 col-xl-12">
								<div class="pbmit-entry-content">
									<div class="pbmit-service_content">
										<div class="">
											<div class="row align-items-center servicepage">
												<div class="col-md-12 col-xl-12 text-center">
													<div class="pbmit-heading">
														<h3 class="pbmit-title">Patient Specific Implants</h3>
														<br></br>
														<p class="pbmit-text w-100 mx-auto text-center">Curewith3D patient-specific implants are manufactured using patient-specific CT imaging data and advanced 3D planning to replicate/replace patient-affected bone contours. Each implant is engineered to achieve the present anatomical fit.</p>
													</div>
												</div>

												<div className="col-sm-3">
													<div class="innerbox">
														<img src="/images/main/service/patient-specific-implants/Pelvic-Implant.jpg" class="img-fluid w-100" alt="Brain Anatomy Model" />
														<h5>Pelvis Implant</h5>
													</div>
												</div>
												<div className="col-sm-3">
													<div class="innerbox">
														<img src="/images/main/service/patient-specific-implants/cranial-implant.jpg" class="img-fluid w-100" alt="Brain Anatomy Model" />
														<h5>Cranial implant </h5>
													</div>
												</div>
												<div className="col-sm-3">
													<div class="innerbox">
														<img src="/images/main/service/patient-specific-implants/3D-joint-replacement-Implants.jpg" class="img-fluid w-100" alt="Brain Anatomy Model" />
														<h5>Custom Talus Implant</h5>
													</div>
												</div>


												<div className="col-sm-3">
													<div class="innerbox">
														<img src="images/main/service/patient-specific-implants/BSSO.jpg" class="img-fluid w-100" alt="Brain Anatomy Model" />
														<h5>SSO / BSSO implant</h5>
													</div>
												</div>
												<div className="col-sm-3">
													<div class="innerbox">
														<img src="/images/main/service/patient-specific-implants/Spinal-Cage.jpg" class="img-fluid w-100" alt="Brain Anatomy Model" />
														<h5>Spinal Cage</h5>
													</div>
												</div>


												<div className="col-sm-3">
													<div class="innerbox">
														<img src="/images/main/service/patient-specific-implants/Tibia.jpg" class="img-fluid w-100" alt="Brain Anatomy Model" />
														<h5>Custom Tibia Implant</h5>
													</div>
												</div>



												<div className="col-sm-3">
													<div class="innerbox">
														<img src="/images/main/service/patient-specific-implants/chin-implants.jpg" class="img-fluid w-100" alt="Brain Anatomy Model" />
														<h5>Chin Implant</h5>
													</div>
												</div>

												<div className="col-sm-3">
													<div class="innerbox">
														<img src="/images/main/service/patient-specific-implants/patient-specific-dental-implant.jpg" class="img-fluid w-100" alt="Brain Anatomy Model" />
														<h5>Patient-specific dental implant</h5>
													</div>
												</div>

											</div>
										</div>
									</div>
								</div>
							</div>

						</div>
					</div>
				</section>
				<br></br>



				<section className="section-lg pt-50 pb-50">
					<div className="container">
						<div className="pbmit-heading-subheading text-center animation-style2 mb-30">
							<h4 className="pbmit-subtitle">FAQs</h4>
						</div>
						<div className="row g-3">
							{faqs.map((f, i) => (
								<div className="col-md-6" key={i}>
									<div className={`cx-faq-item ${openFaq === i ? "active" : ""}`} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
										<div className="cx-faq-question">
											<span>{f.q}</span>
											<span className="cx-faq-toggle">{openFaq === i ? "−" : "+"}</span>
										</div>
										{openFaq === i && <div className="cx-faq-answer">{f.a}</div>}
									</div>
								</div>
							))}
						</div>
					</div>
				</section>

				<section class="section-lgb">
					<div class="container">
						<div class="row g-0">

							<div class="col-md-7">
								<div class="contact-form-rightbox pbmit-bg-color-white">
									<div class="pbmit-heading animation-style2">
										<h2 class="pbmit-title">Let’s Operate Better Surgeries with a 3D Precise Plan.</h2>
									</div>
									<p class="pb-4">Contact us today to discuss your next case or request a demo.</p>
									<form class="contact-form" id="contactForm" onSubmit={registerUser}>
										<div className="row">
											<div className="col-md-6">
												<input type="text" className="form-control" placeholder="Your Name" name="name" />
											</div>
											<div className="col-md-6">
												<input type="email" name="email" className="form-control" placeholder="Email Address" />
												{/* ✅ "emial" → "email" fix kiya */}
											</div>
											<div className="col-md-6">
												<input type="text" className="form-control" name="phone" maxLength="13" minLength="10" pattern="[0-9]*" placeholder="Phone No.*" />
											</div>
											<div className="col-md-6">
												<select className="form-select" name="service" required>
													<option value="">Choose a Service</option>
													<option value="Patient Specific Implants" selected>Patient Specific Implants</option>
													<option value="Custom 3D Printed Surgical Guides">Custom 3D Printed Surgical Guides</option>
													<option value="Virtual Surgical Planning">Virtual Surgical Planning</option>
													<option value="3D Surgical Models">3D Surgical Models</option>
												</select>
											</div>
											<div className="col-md-12">
												<textarea name="message" cols="40" rows="10" className="form-control" placeholder="Message" required></textarea>
											</div>
										</div>
										<div class="pbmit-button-wrapper">
											<button type="submit" className="pbmit-btn pbmit-btn-white" id="submitbuttonform">
												<span class="pbmit-button-content-wrapper">
													<span class="pbmit-button-icon">
														<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60">
															<path d="m31 50.979c-.362.007-.727-.081-1.049-.28-.929-.572-1.212-1.814-.653-2.742.047-.082 5.886-9.826 17.032-15.958h-43.33c-1.103 0-2-.897-2-2s.897-2 2-2h43.33c-11.084-6.097-16.989-15.884-17.047-15.982-.547-.934-.244-2.177.689-2.73.946-.561 2.192-.236 2.757.715.909 1.45 9.433 14.449 24.722 18.046.915.225 1.549 1.026 1.549 1.952s-.63 1.729-1.532 1.948c-15.354 3.61-23.849 16.626-24.767 18.099-.36.577-1.025.919-1.7.932z"></path>
														</svg>
													</span>
													<span class="pbmit-button-text">Get Cost Estimate</span>
												</span>
												<span class="form-btn-loader d-none">
													<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><circle fill="#0036FF" stroke="#0036FF" stroke-width="15" r="15" cx="40" cy="50"><animate attributeName="opacity" calcMode="spline" dur="2" values="1;0;1;" keySplines=".5 0 .5 1;.5 0 .5 1" repeatCount="indefinite" begin="-.4"></animate></circle><circle fill="#0036FF" stroke="#0036FF" stroke-width="15" r="15" cx="100" cy="50"><animate attributeName="opacity" calcMode="spline" dur="2" values="1;0;1;" keySplines=".5 0 .5 1;.5 0 .5 1" repeatCount="indefinite" begin="-.2"></animate></circle><circle fill="#0036FF" stroke="#0036FF" stroke-width="15" r="15" cx="160" cy="50"><animate attributeName="opacity" calcMode="spline" dur="2" values="1;0;1;" keySplines=".5 0 .5 1;.5 0 .5 1" repeatCount="indefinite" begin="0"></animate></circle></svg>
												</span>
											</button>
											<p id="showlabel" style={{ display: "none" }}></p>
										</div>
										<div class="col-md-12 col-lg-12 message-status"></div>
									</form>
								</div>
							</div>
							<div class="col-md-12 col-xl-5 fadeInLeft animated">
								<div class="contact-one-bg mr-0 leatstogether"></div>
							</div>
						</div>
					</div>
				</section>


			</div>


		</>
	);
}
