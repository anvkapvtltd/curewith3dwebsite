import Head from "next/head";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import React, { useState } from "react";
import Slider from "react-slick";
import Marquee from "react-fast-marquee";
import CountUp, { useCountUp } from 'react-countup';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import { TypeAnimation } from 'react-type-animation';


export default function Home() {

	const [openFaq, setOpenFaq] = useState(0);


	const faqs = [
		{ q: "What are 3D surgical models used for?", a: "3D surgical models are used for preoperative planning, surgical rehearsal, medical training, and patient education. They help surgeons visualize complex anatomy in a tangible format before performing the actual procedure." },
		{ q: "How are 3D surgical models created?", a: "We create 3D surgical models using high-resolution CT. The images are converted into detailed 3D reconstructions, segmented anatomically, and manufactured using advanced 3D printing technology for precise replication." },
		{ q: "Are your 3D surgical models patient-specific?", a: "Yes. We offer patient-specific 3D surgical models designed from individual imaging data, ensuring accurate representation of unique anatomical structures and pathology." },
		{ q: "Which specialties benefit from 3D surgical models?", a: "Specialties such as orthopedics, neurosurgery, cardiothoracic surgery, maxillofacial surgery, ENT, kidney tumor, and tumor reconstruction benefit significantly from 3D surgical models, implants, and virtual surgery planning." },
		{ q: "Do 3D surgical models reduce operating time?", a: "Yes. By allowing surgeons to plan and rehearse procedures in advance, 3D surgical models help reduce intraoperative uncertainty, streamline workflow, and potentially shorten operating room time." },
	];

	const benefits = [
		"Enhanced visualization of complex anatomy",
		"Accurate surgical planning accuracy",
		"Pre-operative surgical rehearsal ",
		"Accurate implant and fixation strategy planning",
		"Complex pathology evaluation",
		"Improved patient communication and consent discussions",
		"Useful for resident training and surgical teaching",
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
				<title>Custom 3D Printed Anatomical Models | Curewith3D</title>
				<meta name="description" content="CT/MRI based anatomical bone models, dental models, tumor models, to facilitate pre-surgery planning for complex orthopedic, facial trauma, OMF & cranial cases" />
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
									"@id": "https://www.curewith3d.com/3d-surgical-models#service",
									"name": "3D Surgical Models",
									"url": "https://www.curewith3d.com/3d-surgical-models",
									"serviceType": "Patient-Specific 3D Surgical Models",
									"description": "CT/MRI based anatomical bone models, dental models, tumor models, to facilitate pre-surgery planning for complex orthopedic, facial trauma, OMF & cranial cases",
									"provider": {
										"@id": "https://www.curewith3d.com/#organization"
									},
									"areaServed": {
										"@type": "Country",
										"name": "India"
									},
									"availableChannel": {
										"@type": "ServiceChannel",
										"serviceUrl": "https://www.curewith3d.com/3d-surgical-models"
									}
									},

									{
									"@type": "MedicalProcedure",
									"@id": "https://www.curewith3d.com/3d-surgical-models#procedure",
									"name": "Patient-Specific 3D Surgical Model Creation",
									"description": "CT/MRI based anatomical bone models, dental models, tumor models, to facilitate pre-surgery planning for complex orthopedic, facial trauma, OMF & cranial cases",
									"howPerformed": "Patient CT or MRI scans are segmented using specialized medical imaging software to reconstruct a precise three-dimensional anatomical model. The digital model is reviewed for clinical accuracy and manufactured using medical-grade 3D printing technology to produce a highly detailed physical replica for preoperative planning and surgical simulation.",
									"bodyLocation": "Brain, Skull, Spine, Heart, Lung, Pelvis, Mandible, Maxilla, Knee, Hand, Foot and other patient-specific anatomical structures"
									},

									{
									"@type": "BreadcrumbList",
									"@id": "https://www.curewith3d.com/3d-surgical-models#breadcrumb",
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
										"name": "3D Surgical Models",
										"item": "https://www.curewith3d.com/3d-surgical-models"
										}
									]
									}

								]
								}

							`}
					}
				/>
			</Head>

			<div class="surgical-models-banne">
				<div class="container">
					<div class="pbmit-title-bar-content">
						<div class="pbmit-title-bar-content-inner">
							<div class="pbmit-tbar">
								<div class="pbmit-tbar-inner container">
									<h1 class="pbmit-tbar-title">
										<TypeAnimation

											sequence={[
												100,
												'3D Surgical Models',
												800,
											]}
											speed={10}
											deletionSpeed={5}
											repeat={Infinity}
										/></h1>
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
									<span><span class="post-root post post-post current-item">3D Surgical Models</span></span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div class="page-content" id="page">

				<section class="about-us-section-one fadeIn animated pb-10 pt-60">
					<div class="container">
						<div class="row g-0">
							<div class="col-md-12 col-xl-6">
								<div class="about-us-one-left-box from-scan-to">
									<div class="ihbox-style-area">

									</div>
								</div>
							</div>
							<div class="col-md-12 col-xl-6">
								<div class="about-us-one-right-box pbmit-bg-color-global serviceboxm">
									<div class="pbmit-heading-subheading animation-style5">

										<h2 class="small-title">From Scan to Tangible Insight</h2>
									</div>
									{/* <p class="pbmit-text">
										Your work demands clarity—every cut, every angle, and every decision depends on how well you understand the human body beneath the surface. Our 3D surgical models help you move beyond flat screens and complex slices so you can interact with anatomy in a hands-on, intuitive way. Using advanced segmentation and medical-grade 3D printing, we convert your CT/MRI scans into highly detailed, life-sized anatomical models. These models merge the precision of radiology with the realism of physical structures, making them an essential tool for surgeons, educators, and medical device innovators. Whether you're planning a surgery, conducting medical training, or designing implants, our models bring true-to-life texture, dimension, and orientation to the table.
									</p> */}
									<p class="pbmit-text">
										At Curewith3D, our 3D surgical models transform complex anatomical data into highly detailed, patient-specific physical replicas. These models bridge the gap between digital imaging and real-world surgical execution, through which surgeons plan, rehearse, and refine procedures with confidence.
									</p>
									<p class="pbmit-text">
										Using advanced imaging segmentation and precision manufacturing technologies, we create realistic, high-accuracy models that support surgical planning, medical education, patient communication, and simulation training.
									</p>
								</div>
							</div>
						</div>
					</div>
				</section>


				<section className="background">
					<div class="container borderradius">
						<div class="about-three-bg pt-30 pb-30">
							<div class="row g-0 align-items-center">

								<div class="col-md-12 col-xl-6 order-2 order-md-1 align-items-center">
									{/* <div class="flex align-items-center justify-content-center"> */}
									<div class="about-three-content">
										<div class="pbmit-heading-subheading animation-style2 mb-10">

											<h2 class="pbmit-title">What are 3D Anatomical Models?</h2>
											<p className="cx-body-text">3D anatomical models are physical representations of anatomical structures created from CT or MRI scan data. Unlike generic educational replicas, our models are patient-specific and anatomically accurate. </p>
											<p className="cx-body-text">These models merge the precision of radiology with the realism of physical structures, making them an essential tool for surgeons, educators, and medical device innovators. Whether you are planning a surgery, conducting medical training, or designing implants, our models bring true-to-life texture, dimension, and orientation to the table. </p>
										</div>

									</div>
								</div>
								<div class="col-md-12 col-xl-6 order-1 order-md-2">
									<div class="video-box">
										<img src="/images/main/service/3d-anatomical-models.webp"
											class="img-fluid w-100 imgreduis20" alt="Patient-specific 3D-printed anatomical models from CT scan data" />
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				<section className="background2">
					<div class="container borderradius">
						<div class="about-three-bg pt-30 pb-30">
							<div class="row g-0 align-items-center">
								<div class="col-md-12 col-xl-6">
									<div class="video-box pr-md-30">
										<img src="/images/main/service/3d-benefits.webp"
											class="img-fluid w-100 imgreduis20" alt="3D surgical models used for surgical planning and training" />
									</div>
								</div>
								<div class="col-md-12 col-xl-6">
									<div class="about-three-content">
										<div class="pbmit-heading-subheading animation-style2 mb-10">

											<h2 class="pbmit-title">Benefits of 3D Surgical Models</h2>
											<p>Our models provide tangible clinical advantages, including:</p>
											<ul class="list-group ajrt">
												{benefits.map((item, i) => (
													<li key={i} className="list-group-item">
														<span class="pbmit-icon-list-icon">
															<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
														</span>
														{item}
													</li>
												))}
											</ul>
											<p>When surgeons hold the anatomy in their hands before surgery, they operate with greater clarity and confidence.</p>

										</div>

									</div>
								</div>
							</div>
						</div>
					</div>
				</section>


				<section class="site-content service-details pb-10 pt-10">
					<div class="container">
						<div class="row">
							<div class="col-md-12 col-xl-12">
								<div class="pbmit-entry-content">
									<div class="pbmit-service_content">
										<div class="my-5">
											<div class="row align-items-center servicepage">
												<div class="col-md-12 col-xl-12 text-center">
													<div class="pbmit-heading">
														<h2 class="pbmit-title">Explore Our Range of Anatomical Models </h2>
														<p class="pbmit-text">We offer a comprehensive portfolio of 3D surgical models for key human systems:</p>
													</div>
												</div>

												<div className="col-sm-3">
													<div class="innerbox">
														<img src="images/main/service/3d-surgical-models/all/brain-anatomy-model.jpg" class="img-fluid w-100" alt="Patient-specific 3D-printed brain anatomy model" />
														<h5>Brain Anatomy Model</h5>
													</div>
												</div>
												<div className="col-sm-3">
													<div class="innerbox">
														<img src="images/main/service/3d-surgical-models/all/anatomical-heart-model.jpg" class="img-fluid w-100" alt="3D-printed anatomical heart model" />
														<h5>Anatomical Heart Model</h5>
													</div>
												</div>
												<div className="col-sm-3">
													<div class="innerbox">
														<img src="images/main/service/3d-surgical-models/all/Lung.jpg" class="img-fluid w-100" alt="3D-printed lung anatomy model" />
														<h5>Lung Anatomy Model </h5>
													</div>
												</div>
												<div className="col-sm-3">
													<div class="innerbox">
														<img src="images/main/service/3d-surgical-models/all/eye-anatomy-model.jpg" class="img-fluid w-100" alt="3D-printed eye anatomy model" />
														<h5>Eye Anatomy Model</h5>
													</div>
												</div>
												<div className="col-sm-3">
													<div class="innerbox">
														<img src="images/main/service/3d-surgical-models/all/ear-anatomy-model.jpg" class="img-fluid w-100" alt="3D-printed ear anatomy model " />
														<h5>Ear Anatomy Model</h5>
													</div>
												</div>
												<div className="col-sm-3">
													<div class="innerbox">
														<img src="images/main/service/3d-surgical-models/all/hand-anatomy-model.jpg" class="img-fluid w-100" alt="3D-printed hand anatomy model " />
														<h5>Hand Anatomy Model</h5>
													</div>
												</div>
												<div className="col-sm-3">
													<div class="innerbox">
														<img src="images/main/service/3d-surgical-models/all/foot-anatomy-model.jpg" class="img-fluid w-100" alt="3D-printed foot anatomy model" />
														<h5>Foot Anatomy Model</h5>
													</div>
												</div>
												<div className="col-sm-3">
													<div class="innerbox">
														<img src="images/main/service/3d-surgical-models/all/anatomical-spine-model.jpg" class="img-fluid w-100" alt="3D-printed anatomical spine model" />
														<h5>Anatomical Spine Model</h5>
													</div>
												</div>
												<div className="col-sm-3">
													<div class="innerbox">
														<img src="images/main/service/3d-surgical-models/all/neck-anatomy-model.jpg" class="img-fluid w-100" alt="3D-printed neck anatomy model " />
														<h5>Neck Anatomy Model</h5>
													</div>
												</div>
												<div className="col-sm-3">
													<div class="innerbox">
														<img src="images/main/service/3d-surgical-models/all/pelvis-3d-model.jpg" class="img-fluid w-100" alt="3D-printed pelvis model" />
														<h5>Pelvis 3D Model</h5>
													</div>
												</div>
												<div className="col-sm-3">
													<div class="innerbox">
														<img src="images/main/service/3d-surgical-models/all/scapula-3d-model.jpg" class="img-fluid w-100" alt="3D-printed scapula model" />
														<h5>Scapula 3D Model</h5>
													</div>
												</div>
												<div className="col-sm-3">
													<div class="innerbox">
														<img src="/images/main/service/3d-surgical-models/all/3D-Model-of-Knee-Joint.jpg" class="img-fluid w-100" alt="3D-printed model of knee joint" />
														<h5>3D Model of Knee Joint</h5>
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

				{/* <section className="mb-30">
					<div class="container pbmit-bg-color-white borderradius">
						<div class="about-three-bg pt-30 pb-30">
							<div class="row g-0 align-items-center">
								<div class="col-md-12 col-xl-6">
									<div class="video-box pt-20 pb-20 pl-30 pr-60">
										<img src="images/main/service/how-our-3D.jpg" class="img-fluid w-100 imgreduis20" alt="Brain Anatomy Model" />
									</div>
								</div>
								<div class="col-md-12 col-xl-6">
									<div class="about-three-content">
										<div class="pbmit-heading-subheading animation-style2 mb-10">
											<h2 class="pbmit-title">How Our 3D Printed Models Make a Difference? </h2>
											<ul class="list-group ajrt">
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Clinically Accurate
												</li>
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Realistic mechanical & anatomical properties
												</li>
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Made with advanced 3D printing technology
												</li>
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Surgeon-Friendly Utility
												</li>
												<li class="list-group-item">
													<span class="pbmit-icon-list-icon">
														<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
													</span>
													Reliable for MedTech validation and R&D use
												</li>
											</ul>
										</div>

									</div>
								</div>
							</div>
						</div>
					</div>
				</section> */}

				{/* ================= FAQ ================= */}
				<section className="section-lg pt-50 pb-50 pbmit-bg-color-light">
					<div className="container">
						<div className="pbmit-heading-subheading text-center animation-style2 mb-30">
							<h2 className="">FAQs</h2>
						</div>
						<div className="row g-3">
							{faqs.map((f, i) => (
								<div className="col-md-6" key={i}>
									<div className={`cx-faq-item ${openFaq === i ? "active" : ""}`} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
										<div className="cx-faq-question">
											<h3 className="fs-5">{f.q}</h3>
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
									<p class="pb-4">Your email address will not be published. Required fields are marked *</p>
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
													<option value="Patient Specific Implants">Patient Specific Implants</option>
													<option value="Custom 3D Printed Surgical Guides">Custom 3D Printed Surgical Guides</option>
													<option value="Virtual Surgical Planning">Virtual Surgical Planning</option>
													<option value="3D Surgical Models" selected>3D Surgical Models</option>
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
								<div class="contact-one-bg mr-0"></div>
							</div>
						</div>
					</div>
				</section>


			</div>


		</>
	);
}
