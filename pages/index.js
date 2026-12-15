import Head from "next/head";
import React from "react";
import Slider from "react-slick";
import Marquee from "react-fast-marquee";
import CountUp, { useCountUp } from 'react-countup';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import { TypeAnimation } from 'react-type-animation';


import LightGallery from 'lightgallery/react';

// import styles
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-zoom.css';
import 'lightgallery/css/lg-thumbnail.css';

import 'lightgallery/scss/lightgallery.scss';
import 'lightgallery/scss/lg-zoom.scss';

// import plugins if you need
import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgZoom from 'lightgallery/plugins/zoom';


export default function Home() {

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
		dots: false,
		infinite: true,
		fade: true,
		waitForAnimate: false,
		speed: 2000,
		slidesToShow: 1,
		slidesToScroll: 1,
		initialSlide: 0,
		autoplay: true,
		autoplaySpeed: 3500,
		responsive: [
			{
				breakpoint: 1024,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					infinite: true,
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

	var weserve = {
		dots: false,
		infinite: true,
		waitForAnimate: false,
		speed: 1000,
		slidesToShow: 2,
		slidesToScroll: 1,
		initialSlide: 0,
		autoplay: true,
		autoplaySpeed: 3500,
		responsive: [
			{
				breakpoint: 1024,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					infinite: true,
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

	var settings1 = {
		arrow: false,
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

	var settings2 = {
		dots: false,
		arrow: true,
		infinite: true,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
		initialSlide: 0,
		responsive: [
			{
				breakpoint: 1024,
				settings: {
					slidesToShow: 1,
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
				<title>Patient-Specific Implants & Virtual Surgical Planning | Curewith3D</title>
				<meta name="description" content="Curewith3D delivers patient-specific implants, customised orthopedic implants, virtual surgical planning, and 3D surgical solutions for orthopedic, CMF, neuro, and reconstructive procedures, helping surgeons achieve greater precision and improved patient outcomes." />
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
					"@type": "Organization",
					"@id": "https://www.curewith3d.com/#organization",
					"name": "CureWith3D",
					"url": "https://www.curewith3d.com/",
					"logo": {
						"@type": "ImageObject",
						"url": "https://www.curewith3d.com/images/logo.svg"
					},
					"description": "CureWith3D is a medical technology company specializing in Patient-Specific Implants, Virtual Surgical Planning, Custom 3D Printed Surgical Guides, and 3D Surgical Models for precision surgery.",
					"email": "curewith3d@anvka.com",
					"telephone": "+91-920-555-98-04",
					"address": [
						{
						"@type": "PostalAddress",
						"name": "Registered Office",
						"streetAddress": "M-14, Khasra No. 99/24, M Block Raja Puri, Uttam Nagar",
						"addressLocality": "New Delhi",
						"addressRegion": "Delhi",
						"postalCode": "110059",
						"addressCountry": "IN"
						},
						{
						"@type": "PostalAddress",
						"name": "Corporate Office",
						"streetAddress": "Plot No. 231, Phase IV, Udyog Vihar, Sector 18",
						"addressLocality": "Gurugram",
						"addressRegion": "Haryana",
						"postalCode": "122001",
						"addressCountry": "IN"
						}
					],
					"contactPoint": {
						"@type": "ContactPoint",
						"telephone": "+91-920-555-98-04",
						"contactType": "customer service",
						"email": "curewith3d@anvka.com",
						"areaServed": "IN",
						"availableLanguage": [
						"English",
						"Hindi"
						]
					},
					"sameAs": [
						"https://www.linkedin.com/company/curewith3d/",
						"https://www.instagram.com/curewith3d/",
						"https://www.facebook.com/curewith3d/",
						"https://www.youtube.com/@curewith3d"
					]
					},
					{
					"@type": "WebSite",
					"@id": "https://www.curewith3d.com/#website",
					"url": "https://www.curewith3d.com/",
					"name": "CureWith3D",
					"alternateName": "Cure With 3D",
					"description": "CureWith3D provides Patient-Specific Implants, Virtual Surgical Planning, Custom 3D Printed Surgical Guides, and 3D Surgical Models.",
					"publisher": {
						"@id": "https://www.curewith3d.com/#organization"
					},
					"inLanguage": "en-IN"
					},
					{
					"@type": "BreadcrumbList",
					"@id": "https://www.curewith3d.com/#breadcrumb",
					"itemListElement": [
						{
						"@type": "ListItem",
						"position": 1,
						"name": "Home",
						"item": "https://www.curewith3d.com/"
						}
					]
					}
				]
				}


              `
						}
					}
				/>
			</Head>
			<div class="page-content">

				<section className="bannercx pt-30 pb-30">
					<div className="container">
						<div className="row align-items-center">
							<div className="col-sm-6">
								{/* <h2 className="h2bannerh">Get</h2> */}
								<h1 className="h1cba">Unmatched Accuracy. Unrivaled Confidence.</h1>
								<h2 class="bannetexth">
									<TypeAnimation

										sequence={[

											'With Customized Dental Implants',
											800,
											'With Customized Orthopedic Implants  ',
											800,
											'With Customized Surgical Guides',
											800,

										]}
										speed={10}
										deletionSpeed={5}
										repeat={Infinity}
									/>
								</h2>
								<p>CureWith3D, a healthcare-innovation company focused on creating customized, patient-specific 3D-printed surgical guides, orthopedic & dental implants, and anatomical models.</p>
								{/* <h2 className="h2bannerh">with Custom Surgical Guides.</h2> */}
							</div>
							<div className="col-sm-1"></div>
							<div className="col-sm-5">
								<Slider {...settings}>
									<div className="bannersl">
										<img src="/images/main/slider/maxillofacial-reconstruction-model.webp" class="img-fluid w-100" alt="3D anatomical skull model used for oral and maxillofacial reconstruction planning" />
									</div>
									<div className="bannersl">
										<img src="/images/main/slider/pelvic-orthopedic-implant.webp" class="img-fluid w-100" alt="Patient-specific pelvic implant developed for complex orthopedic reconstruction surgery" />
									</div>
									<div className="bannersl">
										<img src="/images/main/slider/cranial-reconstruction-implant.webp" class="img-fluid w-100" alt="3D printed cranial implant designed for skull reconstruction and neurosurgery applications" />
									</div>
									<div className="bannersl">
										<img src="/images/main/slider/orthopedic-bone-fixation-plate.webp" class="img-fluid w-100" alt="Customized orthopedic bone fixation plate manufactured using precision metal 3D printing" />
									</div>
								</Slider>
							</div>
						</div>
					</div>
				</section>


				<br />
				<br />
				<section class="about-three-bg section-lg pbmit-bg-color-white">
					<div class="container">
						<div class="pb-5">
							<div class="row g-0">
								<div class="col-md-12 col-xl-6">
									<div class="video-box">
										<img class="pbmit-video" src="/images/main/curewith3d-medical-3d-printing-solutions.webp" muted="muted" alt="Advanced medical 3D printing solutions and patient-specific implants by Curewith3D" />
									</div>
								</div>
								<div class="col-md-12 col-xl-6">
									<div class="about-three-content">
										<div class="pbmit-heading-subheading animation-style2 mb-10">
											<h4 class="pbmit-subtitle">Welcome to Curewith3D</h4>
											<h2 class="pbmit-title">We are</h2>
											<div class="pbmit-heading-desc">
												Curewith3D brings innovation in healthcare with specialized and advanced, patient-specific 3D implants for Orthopaedic, Oral & Maxillofacial, and Neurosurgical surgeries. It delivers fully customized implants, precision-engineered surgical guides, and anatomically accurate 3D-printed models that enhance accuracy from preoperative planning to the final procedure. By combining engineering precision with clinical expertise, Curewith3D enables surgeons to operate with greater confidence, improved accuracy, and reduced intraoperative variability—resulting in safer, faster, and more predictable surgical outcomes.
											</div>
										</div>

										<div class="pt-4">
											<a class="pbmit-btn pbmit-btn-blackish" href="/about-us">
												<span class="pbmit-button-content-wrapper">
													<span class="pbmit-button-icon">
														<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60">
															<path d="m31 50.979c-.362.007-.727-.081-1.049-.28-.929-.572-1.212-1.814-.653-2.742.047-.082 5.886-9.826 17.032-15.958h-43.33c-1.103 0-2-.897-2-2s.897-2 2-2h43.33c-11.084-6.097-16.989-15.884-17.047-15.982-.547-.934-.244-2.177.689-2.73.946-.561 2.192-.236 2.757.715.909 1.45 9.433 14.449 24.722 18.046.915.225 1.549 1.026 1.549 1.952s-.63 1.729-1.532 1.948c-15.354 3.61-23.849 16.626-24.767 18.099-.36.577-1.025.919-1.7.932z"></path>
														</svg>
													</span>
													<span class="pbmit-button-text">Know More</span>
												</span>
											</a>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="pb-md-5 pb-4">
							<div class="pbmit-devider-text">
								<span>fun and facts</span>
							</div>
						</div>
						<div class="row g-0">
							<div class="col-md-6 col-xl-3">
								<div class="pbminfotech-ele-fid-style-2">
									<div class="pbmit-fld-contents">
										<div class="pbmit-fld-wrap text-center">
											<h4 class="pbmit-fid-inner">
												<span class="pbmit-fid-before"></span>
												<span class="pbmit-number-rotate numinate"><CountUp end={500} enableScrollSpy /></span>
												<span class="pbmit-fid"><span>+</span></span>
											</h4>
											<span class="pbmit-fid-title">Surgical procedures supported <br></br>with custom 3D solutions </span>
										</div>
									</div>
								</div>
							</div>
							<div class="col-md-6 col-xl-3 mt-md-0 mt-4">
								<div class="pbminfotech-ele-fid-style-2">
									<div class="pbmit-fld-contents">
										<div class="pbmit-fld-wrap text-center">
											<h4 class="pbmit-fid-inner">
												<span class="pbmit-fid-before"></span>
												<span class="pbmit-number-rotate numinate"><CountUp end={98} enableScrollSpy /></span>
												<span class="pbmit-fid"><span>%</span></span>
											</h4>
											<span class="pbmit-fid-title">Accuracy rate in patient-specific <br></br>implant fitting  </span>
										</div>
									</div>
								</div>
							</div>
							<div class="col-md-6 col-xl-3 mt-xl-0 mt-4">
								<div class="pbminfotech-ele-fid-style-2">
									<div class="pbmit-fld-contents">
										<div class="pbmit-fld-wrap text-center">
											<h4 class="pbmit-fid-inner">
												<span class="pbmit-fid-before"></span>
												<span class="pbmit-number-rotate numinate"><CountUp end={100} enableScrollSpy /></span>
												<span class="pbmit-fid"><span>+</span></span>
											</h4>
											<span class="pbmit-fid-title">Healthcare facilities and surgeons <br></br>trust our technology</span>
										</div>
									</div>
								</div>
							</div>
							<div class="col-md-6 col-xl-3 mt-xl-0 mt-4">
								<div class="pbminfotech-ele-fid-style-2">
									<div class="pbmit-fld-contents">
										<div class="pbmit-fld-wrap text-center">
											<h4 class="pbmit-fid-inner">
												<span class="pbmit-fid-before"></span>
												<span class="pbmit-number-rotate numinate"><CountUp end={40} enableScrollSpy /></span>
												<span class="pbmit-fid"><span>%</span></span>
											</h4>
											<span class="pbmit-fid-title">Reduction in average surgery <br></br>time with pre-planning </span>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* 
				<section class="section-mdb pb-50 pt-50">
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
				{/* <!-- Marquee End -->

			<!-- Service Start -->  */}
				<section class="section-lg pbmit-bg-color-blackish px-xl-4 px-2 homeservice pt-50 pb-50">
					<div class="container">
						<div class="row g-0 align-items-center">
							<div class="col-md-6 col-768-12">
								<div class="pbmit-heading-subheading animation-style2">
									<h4 class="pbmit-subtitle">Our Services</h4>
									<h2 class="pbmit-title">3D Printing Services</h2>
								</div>
							</div>
							<div class="col-md-6 colorw">
								Get Precision In Your Practice/ Precision Tools for Smarter Surgical Decisions/ Advanced 3D Solutions Built for Clinical Precision
							</div>
						</div>
					</div>
					<div class="container-fluid padingRL">
						<div class="swiper-slider">
							<div class="swiper-wrapper1">
								<Slider {...settings1}>
									<article class="pbmit-service-style-4 swiper-slide">
										<div class="pbminfotech-post-item">
											<div class="pbminfotech-box-content">
												<div class="pbmit-box-content-wrap">
													<div class="pbmit-service-image-wrapper">
														<div class="pbmit-featured-img-wrapper">
															<div class="pbmit-featured-wrapper">
																<a href="/patient-specific-implants"><img src="/images/main/patient-specific-implants.webp" class="img-fluid" alt="Surgeons examining patient-specific implants developed using advanced medical 3D printing" /></a>
															</div>
														</div>
													</div>
													<div class="pbmit-box-content-inner">
														<div class="pbmit-contant-box">
															<h3 class="pbmit-service-title">
																<a href="/patient-specific-implants">Patient-Specific Implants </a>
															</h3>
															<div class="pbmit-service-description">
																Biocompatible 3D-printed implants customized to individual patient anatomy.
															</div>
														</div>
													</div>
												</div>
												<div class="pbmit-shape-wraper">
													<div class="pbmit-shape-wraper-inner">
														<a class="pbmit-service-btn" href="/patient-specific-implants" title="Elemental Analysis">
															<span class="pbmit-button-icon-wrapper">
																<span class="pbmit-button-icon">
																	<i class="pbmit-base-icon-black-arrow-1"></i>
																</span>
															</span>
														</a>
													</div>
												</div>
											</div>
										</div>
									</article>

									<article class="pbmit-service-style-4 swiper-slide">
										<div class="pbminfotech-post-item">
											<div class="pbminfotech-box-content">
												<div class="pbmit-box-content-wrap">
													<div class="pbmit-service-image-wrapper">
														<div class="pbmit-featured-img-wrapper">
															<div class="pbmit-featured-wrapper">
																<a href="/custom-3d-printed-surgical-guides"><img src="/images/main/custom-3d-surgical-guides.webp" class="img-fluid" alt="	Customized 3D printed surgical guides designed for accurate and efficient surgical procedures" /></a>
															</div>
														</div>
													</div>
													<div class="pbmit-box-content-inner">
														<div class="pbmit-contant-box">
															<h3 class="pbmit-service-title">
																<a href="/custom-3d-printed-surgical-guides">Custom Surgical Guides </a>
															</h3>
															<div class="pbmit-service-description">
																Patient-specific surgical guides with millimeter-perfect accuracy during complex orthopedic, dental, and maxillofacial procedures.
															</div>
														</div>
													</div>
												</div>
												<div class="pbmit-shape-wraper">
													<div class="pbmit-shape-wraper-inner">
														<a class="pbmit-service-btn" href="/custom-3d-printed-surgical-guides" title="Elemental Analysis">
															<span class="pbmit-button-icon-wrapper">
																<span class="pbmit-button-icon">
																	<i class="pbmit-base-icon-black-arrow-1"></i>
																</span>
															</span>
														</a>
													</div>
												</div>
											</div>
										</div>
									</article>


									<article class="pbmit-service-style-4 swiper-slide">
										<div class="pbminfotech-post-item">
											<div class="pbminfotech-box-content">
												<div class="pbmit-box-content-wrap">
													<div class="pbmit-service-image-wrapper">
														<div class="pbmit-featured-img-wrapper">
															<div class="pbmit-featured-wrapper">
																<a href="/virtual-surgical-planning"><img src="/images/main/virtual-surgical-planning-modeling.webp" class="img-fluid" alt="Virtual surgical planning software used for precision healthcare and advanced surgical simulation" /></a>
															</div>
														</div>
													</div>
													<div class="pbmit-box-content-inner">
														<div class="pbmit-contant-box">
															<h3 class="pbmit-service-title">
																<a href="/virtual-surgical-planning">Virtual Surgery Planning  </a>
															</h3>
															<div class="pbmit-service-description">
																Advanced digital simulations using patient-specific 3D models to rehearse surgeries.
															</div>
														</div>
													</div>
												</div>
												<div class="pbmit-shape-wraper">
													<div class="pbmit-shape-wraper-inner">
														<a class="pbmit-service-btn" href="/virtual-surgical-planning" title="Elemental Analysis">
															<span class="pbmit-button-icon-wrapper">
																<span class="pbmit-button-icon">
																	<i class="pbmit-base-icon-black-arrow-1"></i>
																</span>
															</span>
														</a>
													</div>
												</div>
											</div>
										</div>
									</article>

									<article class="pbmit-service-style-4 swiper-slide">
										<div class="pbminfotech-post-item">
											<div class="pbminfotech-box-content">
												<div class="pbmit-box-content-wrap">
													<div class="pbmit-service-image-wrapper">
														<div class="pbmit-featured-img-wrapper">
															<div class="pbmit-featured-wrapper">
																<a href="/3d-surgical-models"><img src="/images/main/custom-3d-anatomical-models.webp" class="img-fluid" alt="	Customized 3D printed surgical guides designed for accurate and efficient surgical procedures" /></a>
															</div>
														</div>
													</div>
													<div class="pbmit-box-content-inner">
														<div class="pbmit-contant-box">
															<h3 class="pbmit-service-title">
																<a href="/3d-surgical-models">Custom Anatomical Models</a>
															</h3>
															<div class="pbmit-service-description">
																Detailed pre-surgical planning 3D printed anatomical models that enable surgeons to visualize, plan and practice complex cases.
															</div>
														</div>
													</div>
												</div>
												<div class="pbmit-shape-wraper">
													<div class="pbmit-shape-wraper-inner">
														<a class="pbmit-service-btn" href="/3d-surgical-models" title="Elemental Analysis">
															<span class="pbmit-button-icon-wrapper">
																<span class="pbmit-button-icon">
																	<i class="pbmit-base-icon-black-arrow-1"></i>
																</span>
															</span>
														</a>
													</div>
												</div>
											</div>
										</div>
									</article>


									{/* <article class="pbmit-service-style-4 swiper-slide">
										<div class="pbminfotech-post-item">
											<div class="pbminfotech-box-content">
												<div class="pbmit-box-content-wrap">
													<div class="pbmit-service-image-wrapper">
														<div class="pbmit-featured-img-wrapper">
															<div class="pbmit-featured-wrapper">
																<img src="/images/main/medical-device-prototyping.jpg" class="img-fluid" alt="" />
															</div>
														</div>
													</div>
													<div class="pbmit-box-content-inner">
														<div class="pbmit-contant-box">
															<h3 class="pbmit-service-title">
																<a href="#">Medical Device Prototyping </a>
															</h3>
															<div class="pbmit-service-description">
																Rapid prototyping services for medical device manufacturers and innovators developing next-gen healthcare solutions.
															</div>
														</div>
													</div>
												</div>
												<div class="pbmit-shape-wraper">
													<div class="pbmit-shape-wraper-inner">
														<a class="pbmit-service-btn" href="#" title="Elemental Analysis">
															<span class="pbmit-button-icon-wrapper">
																<span class="pbmit-button-icon">
																	<i class="pbmit-base-icon-black-arrow-1"></i>
																</span>
															</span>
														</a>
													</div>
												</div>
											</div>
										</div>
									</article> */}

									{/* <article class="pbmit-service-style-4 swiper-slide">
										<div class="pbminfotech-post-item">
											<div class="pbminfotech-box-content">
												<div class="pbmit-box-content-wrap">
													<div class="pbmit-service-image-wrapper">
														<div class="pbmit-featured-img-wrapper">
															<div class="pbmit-featured-wrapper">
																<img src="/images/main/medical-education-model.jpg" class="img-fluid" alt="" />
															</div>
														</div>
													</div>
													<div class="pbmit-box-content-inner">
														<div class="pbmit-contant-box">
															<h3 class="pbmit-service-title">
																<a href="#">Patient Education Models </a>
															</h3>
															<div class="pbmit-service-description">
																Visual anatomical models that help you communicate diagnoses & treatment plans effectively to patients.
															</div>
														</div>
													</div>
												</div>
												<div class="pbmit-shape-wraper">
													<div class="pbmit-shape-wraper-inner">
														<a class="pbmit-service-btn" href="#" title="Elemental Analysis">
															<span class="pbmit-button-icon-wrapper">
																<span class="pbmit-button-icon">
																	<i class="pbmit-base-icon-black-arrow-1"></i>
																</span>
															</span>
														</a>
													</div>
												</div>
											</div>
										</div>
									</article> */}
								</Slider>
							</div>
						</div>
					</div>
				</section>
				<section class="section-lgx pt-40 pb-40 about-three-bg pbmit-bg-color-white mt-50 mb-50">
					<div class="">
						<div class="pbmit-heading-subheading text-center animation-style2">
							<h2 class="pbmit-title">Specialties We Serve </h2>
						</div>
						<div class="pbmit-tab2 maintabs imgbx">
							<div class="tab-content">
								<Slider {...weserve}>

									<div class="tab-pane show active" id="tab-2-1" role="tabpanel">
										<div class="pbmit-column-innerx">
											<div class="row g-0 align-items-center">
												<div class="col-md-12 col-xl-5 pbmit-tab-img">
													<img src="/images/main/orthopedic.webp" class="img-fluid" alt="Orthopedics" />
												</div>
												<div class="col-md-12 col-xl-7 pbmit-tab-list">
													<div className="innerx">
														<h2>Orthopedics</h2>
														<div>Our advanced 3D planning solutions support surgeons in trauma management, joint replacement, limb reconstruction, and complex deformity correction surgeries. </div>

														<ul class="list-group ajrt">

															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																	<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
																</span>
																Osteotomy, drill, and screw guides
															</li>
															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																	<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
																</span>
																Patient specific orthopedic implants
															</li>
															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																	<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
																</span>
																Customized anatomical models
															</li>
															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																	<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
																</span>
																Bespoke pelvic implants
															</li>
															{/* 
															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																<i aria-hidden="true" class="pbmit-base-icon-checked"></i>						
															</span>
																Virtual Surgery Planning (VSP)
															</li> */}
														</ul>
													</div>
												</div>
											</div>
										</div>
									</div>

									<div class="tab-pane" id="tab-2-2" role="tabpanel">
										<div class="pbmit-column-innerx">
											<div class="row g-0 align-items-center">
												<div class="col-md-12 col-xl-5 pbmit-tab-img">
													<img src="/images/main/oral-maxillofacial-surgery.webp" class="img-fluid" alt="oral maxillofacial surgery" />
												</div>
												<div class="col-md-12 col-xl-7 pbmit-tab-list">
													<div className="innerx">
														<h2>Oral & Maxillofacial Surgery </h2>
														<div>Our advanced custom 3D-printed solutions elevate surgical precision in facial trauma repair, congenital corrections, corrective jaw surgery, & craniofacial reconstructions.</div>
														<ul class="list-group ajrt">
															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																	<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
																</span>
																Patient-specific implants
															</li>
															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																	<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
																</span>
																Cutting guides for Fibula free flap reconstruction
															</li>
															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																	<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
																</span>
																Custom mandibular and maxillary splints
															</li>
															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																	<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
																</span>
																Ankylosis release cutting guides
															</li>
														</ul>
													</div>
												</div>
											</div>
										</div>
									</div>

									<div class="tab-pane" id="tab-2-3" role="tabpanel">
										<div class="pbmit-column-innerx">
											<div class="row g-0 align-items-center">
												<div class="col-md-12 col-xl-5 pbmit-tab-img">
													<img src="/images/main/neurosurgery.webp" class="img-fluid" alt="neurosurgery" />
												</div>
												<div class="col-md-12 col-xl-7 pbmit-tab-list">
													<div className="innerx">
														<h2>Neurosurgery  </h2>
														<div>Advanced 3D-printed, custom-fit spinal and cranial solutions engineered to achieve precise anatomical reconstruction and biomechanical stability.</div>
														<ul class="list-group ajrt">

															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																	<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
																</span>
																Custom PEEK Cranial Plates
															</li>
															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																	<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
																</span>
																3D printed custom titanium cranial plates
															</li>
															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																	<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
																</span>
																Custom Spinal Cages
															</li>
															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																	<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
																</span>
																Bespoke Spinal Jigs
															</li>
															{/* 
															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																<i aria-hidden="true" class="pbmit-base-icon-checked"></i>						
															</span>
																Virtual Surgery Planning (VSP)
															</li> */}
														</ul>
													</div>
												</div>
											</div>
										</div>
									</div>

									<div class="tab-pane" id="tab-2-4" role="tabpanel">
										<div class="pbmit-column-innerx">
											<div class="row g-0 align-items-center">
												<div class="col-md-12 col-xl-5 pbmit-tab-img">
													<img src="/images/main/oncology-and-reconstructive-surgery.webp" class="img-fluid" alt="oncology and reconstructive surgery" />
												</div>
												<div class="col-md-12 col-xl-7 pbmit-tab-list">
													<div className="innerx">
														<h2>Oncology & Reconstructive Surgery</h2>
														<div>Integrated solutions supporting precise tumor resection with safe surgical margins, followed by high-fidelity reconstructive outcomes that promote optimal post-resection restoration & faster recovery.</div>
														<ul class="list-group ajrt">
															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																	<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
																</span>
																Tumor resection guides
															</li>
															<li class="list-group-item">
																<span class="pbmit-icon-list-icon">
																	<i aria-hidden="true" class="pbmit-base-icon-checked"></i>
																</span>
																Virtual Surgery Planning (VSP)
															</li>
														</ul>
													</div>
												</div>
											</div>
										</div>
									</div>
								</Slider>
							</div>
						</div>
					</div>
				</section>


				{/* <section class="section-lgx pt-40 pb-40 about-three-bg pbmit-bg-color-white mt-50 mb-50">
					<div class="container">
						<div class="pbmit-heading-subheading text-center animation-style2">						
							<h2 class="pbmit-title">Specialties We Serve </h2>
						</div>
						<Tabs>
							<div class="pbmit-tab maintabs">
								<ul class="nav nav-tabs" role="tablist">
									<TabList>
										<Tab>
											<span class="nav-item">
												<a class="nav-link" aria-selected="true" role="tab">
													<span>Orthopedics</span>
													<i class=" pbmit-base-icon-black-arrow-1"></i>
												</a>
											</span>
										</Tab>

										<Tab>
											<span class="nav-item">
												<a class="nav-link" aria-selected="true" role="tab">
													<span>Oral & Maxillofacial Surgery</span>
													<i class=" pbmit-base-icon-black-arrow-1"></i>
												</a>
											</span>
										</Tab>
										<Tab>
											<span class="nav-item">
												<a class="nav-link" aria-selected="true" role="tab">
													<span>Neurosurgery</span>
													<i class=" pbmit-base-icon-black-arrow-1"></i>
												</a>
											</span>
										</Tab>
										<Tab>
											<span class="nav-item">
												<a class="nav-link" aria-selected="true" role="tab">
													<span>Oncology & Reconstructive Surgery </span>
													<i class=" pbmit-base-icon-black-arrow-1"></i>
												</a>
											</span>
										</Tab>
									</TabList>
								</ul>
								<div class="tab-content">
									<TabPanel>
										<div class="tab-pane show active" id="tab-2-1" role="tabpanel">
											<div class="pbmit-column-inner">
												<div class="row g-0 align-items-center">
													<div class="col-md-12 col-xl-5 pbmit-tab-img">
														<img src="images/homepage-1/tab/tab-img-01.jpg" class="img-fluid" alt="" />
													</div>
													<div class="col-md-12 col-xl-7 pbmit-tab-list">
														<h2>Orthopedics</h2>
														<div>Precision and predictability are critical in orthopedic surgery, where millimeters can determine long-term patient outcomes. Our advanced 3D planning solutions support surgeons in trauma management, joint replacement, limb reconstruction, and complex deformity correction surgeries. </div>
														<ul>
															<li class="list-group-item">
																Custom orthopedic surgical cutting guides or "jigs"
															</li>
															<li class="list-group-item">
																Osteotomy, drill, and screw guides
															</li>
															<li class="list-group-item">
																Patient specific orthopedic implants
															</li>
															<li class="list-group-item">
																Customized anatomical models
															</li>
															<li class="list-group-item">
																Bespoke pelvic implants
															</li>
															<li class="list-group-item">
																Virtual Surgery Planning (VSP)
															</li>
														</ul>
													</div>
												</div>
											</div>
										</div>
									</TabPanel>
									<TabPanel>
										<div class="tab-pane" id="tab-2-2" role="tabpanel">
											<div class="pbmit-column-inner">
												<div class="row g-0 align-items-center">
													<div class="col-md-12 col-xl-5 pbmit-tab-img">
														<img src="images/homepage-1/tab/tab-img-02.jpg" class="img-fluid" alt="" />
													</div>
													<div class="col-md-12 col-xl-7 pbmit-tab-list">
														<h2>Oral & Maxillofacial Surgery </h2>
														<div>Craniofacial cases require exact anatomical restoration to protect aesthetics and function. Our advanced custom 3D-printed solutions elevate surgical precision in facial trauma repair, congenital corrections, corrective jaw surgery, & craniofacial reconstructions.</div>
														<ul>
															<li class="list-group-item">
																Patient-specific implants 
															</li>
															<li class="list-group-item">
																Cutting guides for Fibula free flap reconstruction 
															</li>
															<li class="list-group-item">
																Custom mandibular and maxillary splints 
															</li>
															<li class="list-group-item">
																Ankylosis release cutting guides 
															</li>
															<li class="list-group-item">
																Custom surgical guides for Bilateral Sagittal Split Osteotomy (BSSO) 
															</li>
															<li class="list-group-item">
																Custom subperiosteal mplants 
															</li>
															<li class="list-group-item">
																Bespoke Anatomical models 
															</li>
															<li class="list-group-item">
																Virtual surgery planning (VSP) 
															</li>
														</ul>
													</div>
												</div>
											</div>
										</div>
									</TabPanel>
									<TabPanel>
										<div class="tab-pane" id="tab-2-3" role="tabpanel">
											<div class="pbmit-column-inner">
												<div class="row g-0 align-items-center">
													<div class="col-md-12 col-xl-5 pbmit-tab-img">
														<img src="images/homepage-1/tab/tab-img-03.jpg" class="img-fluid" alt="" />
													</div>
													<div class="col-md-12 col-xl-7 pbmit-tab-list">
														<h2>Neurosurgery  </h2>
														<div>Advanced 3D-printed, custom-fit spinal and cranial solutions engineered to achieve precise anatomical reconstruction and biomechanical stability. Developed to restore cranial and spinal defects while minimizing intraoperative complication risk. </div>
														<ul>
															<li class="list-group-item">
																Patient-specific anatomical models of brain & spine
															</li>
															<li class="list-group-item">
																Custom PEEK Cranial Plates 
															</li>
															<li class="list-group-item">
																3D printed custom titanium cranial plates
															</li>
															<li class="list-group-item">
																Custom Spinal Cages
															</li>
															<li class="list-group-item">
																Bespoke Spinal Jigs
															</li>
															<li class="list-group-item">
																Virtual Surgery Planning (VSP)
															</li>															
														</ul>
													</div>
												</div>
											</div>
										</div>
									</TabPanel>
									<TabPanel>
										<div class="tab-pane" id="tab-2-4" role="tabpanel">
											<div class="pbmit-column-inner">
												<div class="row g-0 align-items-center">
													<div class="col-md-12 col-xl-5 pbmit-tab-img">
														<img src="images/homepage-1/tab/tab-img-04.jpg" class="img-fluid" alt="" />
													</div>
													<div class="col-md-12 col-xl-7 pbmit-tab-list">
														<h2>Oncology & Reconstructive Surgery</h2>
														<div>Integrated solutions supporting precise tumor resection with safe surgical margins, followed by high-fidelity reconstructive outcomes that promote optimal post-resection restoration & faster recovery.</div>
														<ul>
															<li class="list-group-item">
																Tumor resection guides
															</li>
															<li class="list-group-item">
																Virtual Surgery Planning (VSP)
															</li>
														</ul>
													</div>
												</div>
											</div>
										</div>
									</TabPanel>
							
								</div>
							</div>
						</Tabs>
					</div>
				</section> */}


				<section class="px-xl-4 px-2 weserve">
					<div class="container-flui px-20">
						<div class="row">
							<div className="col-sm-12">
								<div class="pbmit-heading-subheading text-center animation-style2">
									<h2 class="pbmit-title">Why Curewith3D?</h2>
									<p>Because precision begins before the incision.</p>
								</div>
							</div>
							<div className="col-sm-3">
								<article class="pbmit-miconheading-style-7 swiper-slide">
									<div class="pbmit-ihbox-style-7">
										<div class="pbmit-ihbox-box">
											<div class="pbmit-icon-wrapper">
												<img src="/images/main/proven-accuracy.webp" class="img-fluid" alt="proven accuracy" />
												<h2 class="pbmit-element-title">
													Proven Accuracy
												</h2>
											</div>
											<div class="pbmit-content-wrapper">
												<div class="pbmit-heading-desc">Surgical guides with sub-millimeter precision.</div>
											</div>
										</div>
									</div>
								</article>
							</div>
							<div className="col-sm-3">
								<article class="pbmit-miconheading-style-7 swiper-slide">
									<div class="pbmit-ihbox-style-7">
										<div class="pbmit-ihbox-box">
											<div class="pbmit-icon-wrapper">
												<img src="/images/main/faster-turnaround.webp" class="img-fluid" alt="faster turnaround" />
												<h2 class="pbmit-element-title">
													Faster Turnaround
												</h2>
											</div>
											<div class="pbmit-content-wrapper">
												<div class="pbmit-heading-desc">Digital workflow enables rapid production.</div>
											</div>
										</div>

									</div>
								</article>
							</div>
							<div className="col-sm-3">
								<article class="pbmit-miconheading-style-7 swiper-slide">
									<div class="pbmit-ihbox-style-7">
										<div class="pbmit-ihbox-box">
											<div class="pbmit-icon-wrapper">
												<img src="/images/main/regulatory-compliance.webp" class="img-fluid" alt="regulatory compliance" />
												<h2 class="pbmit-element-title">
													Regulatory Compliance
												</h2>
											</div>
											<div class="pbmit-content-wrapper">
												<div class="pbmit-heading-desc">Full compliance with medical device regulations, quality management standards, and sterilization protocols.</div>
											</div>
										</div>

									</div>
								</article>
							</div>
							<div className="col-sm-3">
								<article class="pbmit-miconheading-style-7 swiper-slide">
									<div class="pbmit-ihbox-style-7">
										<div class="pbmit-ihbox-box">
											<div class="pbmit-icon-wrapper">
												<img src="/images/main/24x7-support.webp" class="img-fluid" alt="24x7-support" />
												<h2 class="pbmit-element-title">Dedicated Support</h2>
											</div>
											<div class="pbmit-content-wrapper">
												<div class="pbmit-heading-desc">24/7 support team available throughout the design, production, and implementation process.</div>
											</div>
										</div>

									</div>
								</article>
							</div>

						</div>
					</div>
				</section>

				<section class="px-xl-4 px-2 weserve">
					<div class="container-flu px-20">
						<div class="row">
							<div className="col-sm-12">
								<div class="pbmit-heading-subheading text-center animation-style2 mb-20 mt-10">
									<h2 class="pbmit-title">Latest News</h2>
									{/* <p>Because precision begins before the incision.</p> */}
								</div>
							</div>


							<div className="col-sm-1">

							</div>
							<div className="col-sm-10 cfgf">

								<LightGallery speed={500} plugins={[lgThumbnail, lgZoom]}>

									<a href="/images/news/news33.webp">
										<img alt="img1" className="dds" src="/images/news/news33.webp" />
									</a>

									<a href="/images/news/news44.webp">
										<img alt="img1" className="dds" src="/images/news/news44.webp" />
									</a>
									<a href="/images/news/news22.webp">
										<img alt="img1" className="dds" src="/images/news/news22.webp" />
									</a>
								</LightGallery>

							</div>



						</div>
					</div>
				</section>


				<section class="px-xl-4 px-2 mt-50">
					<div class="container-flui px-20">
						<div class="row g-0">
							<div class="col-md-12 col-xl-6 fadeInLeft animated">
								<div class="contact-one-bg transform-your-surgical"></div>
							</div>
							<div class="col-md-12 col-xl-6 fadeInRight animated">
								<div class="contact-one-form-area pbmit-bg-color-blackish">
									<div class="pbmit-heading-subheading animation-style2">
										<h4 class="pbmit-subtitle">Contact Us</h4>
										<h2 class="pbmit-title">Transform Your Surgical Precision Today</h2>
									</div>
									<form className="formsc" id="contactForm" onSubmit={registerUser}>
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
													<option value="3D Surgical Models">3D Surgical Models</option>
													<option value="Patient Specific Implants">Patient Specific Implants</option>
													<option value="Custom 3D Printed Surgical Guides">Custom 3D Printed Surgical Guides</option>
												</select>
											</div>
											<div className="col-md-12">
												<textarea name="message" cols="40" rows="10" className="form-control" placeholder="Message" required></textarea>
											</div>
										</div>

										<div className="pbmit-button-wrapper">
											<button type="submit" className="pbmit-btn pbmit-btn-white" id="submitbuttonform">
												<span className="pbmit-button-content-wrapper">
													<span className="pbmit-button-icon">
														<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60">
															<path d="m31 50.979c-.362.007-.727-.081-1.049-.28-.929-.572-1.212-1.814-.653-2.742.047-.082 5.886-9.826 17.032-15.958h-43.33c-1.103 0-2-.897-2-2s.897-2 2-2h43.33c-11.084-6.097-16.989-15.884-17.047-15.982-.547-.934-.244-2.177.689-2.73.946-.561 2.192-.236 2.757.715.909 1.45 9.433 14.449 24.722 18.046.915.225 1.549 1.026 1.549 1.952s-.63 1.729-1.532 1.948c-15.354 3.61-23.849 16.626-24.767 18.099-.36.577-1.025.919-1.7.932z"></path>
														</svg>
													</span>
													<span className="pbmit-button-text">Get Cost Estimate</span>
												</span>
											</button>
											<p id="showlabel" style={{ display: "none" }}></p>
										</div>
									</form>
								</div>
							</div>
						</div>
					</div>
				</section>

				<section class="text-center pt-60 pb-60">
					<div class="container">
						<div class="row">
							<div class="col-lg-12">
								<div class="section-title">
									<div class="pbmit-heading-subheading text-center animation-style2">
										<h4 class="pbmit-subtitle">How We Do It?</h4>
										<h2 class="pbmit-title">Simplifying Precision in Every Step </h2>
									</div>
								</div>
							</div>
						</div>

						<div class="row">

							<div class="col">
								<div class="work-process">
									<div class="step-num-box">
										<div class="step-icon"><span>
											<img src="/images/main/process/p1.png" class="img-fluid" alt="" />
										</span>
										</div>
									</div>
									<div class="step-desc">
										<h4>Submit Medical Imaging</h4>
										<p class="mb-0">Upload CT or MRI scans through our secure portal or coordinate directly with our clinical team.</p>
									</div>
								</div>
							</div>
							<div class="col">
								<div class="work-process">
									<div class="step-num-box">
										<div class="step-icon"><span><img src="/images/main/process/p2.png" class="img-fluid" alt="" /></span>
										</div>
									</div>
									<div class="step-desc">
										<h4>Virtual Planning</h4>
										<p class="mb-0">Our engineers create 3D anatomical reconstructions and design patient-specific solutions in consultation with your surgical team.</p>
									</div>
								</div>
							</div>
							<div class="col">
								<div class="work-process">

									<div class="step-num-box">
										<div class="step-icon"><span><img src="/images/main/process/p3.png" class="img-fluid" alt="" /></span>
										</div>
									</div>
									<div class="step-desc">
										<h4>Approval & Production</h4>
										<p class="mb-0"> Review the digital surgery plan & take Surgeon's approval before we proceed with medical-grade 3D printing.</p>
									</div>
								</div>
							</div>
							<div class="col">
								<div class="work-process">

									<div class="step-num-box">
										<div class="step-icon"><span><img src="/images/main/process/p4.png" class="img-fluid" alt="" /></span>
										</div>
									</div>
									<div class="step-desc">
										<h4>Quality Verification</h4>
										<p class="mb-0">Every product undergoes dimensional inspection, biocompatibility validation, and sterilization before delivery.</p>
									</div>
								</div>
							</div>
							<div class="col">
								<div class="work-process">
									<div class="step-num-box">
										<div class="step-icon"><span><img src="/images/main/process/p5.png" class="img-fluid" alt="" /></span>
										</div>
									</div>
									<div class="step-desc">
										<h4>Clinical Application</h4>
										<p class="mb-0">Receive your custom solution with comprehensive documentation and clinical support for surgical implementation.</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				<section class="pbmit-bg-color-secondary testimonial-sec-two mb-40">
					<div class="container-fluid p-0">
						<div class="row g-0">
							<div class="col-md-12 col-xl-6">
								<div class="testimonial-two-bg">
									<div class="fid-style-box">
										<div class="pbminfotech-ele-fid-style-3">
											<div class="pbmit-fld-contents">
												<div class="pbmit-fld-wrap">
													<h4 class="pbmit-fid-inner">
														<span class="pbmit-fid-before"></span>
														<span class="pbmit-number-rotate numinate"><CountUp end={100} enableScrollSpy /></span>
														<span class="pbmit-fid"><span> +</span></span>
													</h4>
													<span class="pbmit-fid-title">Healthcare facilities and surgeons <br></br>trust our technology</span>
												</div>
											</div>

										</div>
									</div>
								</div>
							</div>
							<div class="col-md-12 col-xl-6">
								<div class="testimonial-two-box">
									<div class="pbmit-heading-subheading animation-style5">
										<h4 class="pbmit-subtitle">Testimonial </h4>
										<h2 class="pbmit-title">Trusted by Leading Surgeons </h2>
									</div>
									<div class="swiper-slider1">
										<div class="swiper-wrapper1">
											<Slider {...settings2}>
												<article class="pbmit-testimonial-style-2 swiper-slide">
													<div class="pbminfotech-post-item">
														<div class="pbmit-box-content-wrap">
															<div class="pbminfotech-box-desc">
																<blockquote class="pbminfotech-testimonial-text">
																	<p>“Curewith3D's surgical guides have transformed my complex revision surgeries. The precision is remarkable, and my patients experience better outcomes with reduced surgical time.”</p>
																</blockquote>
															</div>
															<div class="pbminfotech-box-author d-flex align-items-center">
																<div class="pbminfotech-box-img">
																	<div class="pbmit-featured-img-wrapper">
																		<div class="pbmit-featured-wrapper">
																			<img src="images/homepage-2/testimonial/m1.jpg" class="img-fluid" alt="" />
																		</div>
																	</div>
																</div>
																<div class="pbmit-auther-content">
																	<h3 class="pbminfotech-box-title">Dr. Rajesh Sharma</h3>
																	<div class="pbminfotech-testimonial-detail">Orthopedic Surgeon</div>
																</div>
															</div>
														</div>
													</div>
												</article>
												<article class="pbmit-testimonial-style-2 swiper-slide">
													<div class="pbminfotech-post-item">
														<div class="pbmit-box-content-wrap">
															<div class="pbminfotech-box-desc">
																<blockquote class="pbminfotech-testimonial-text">
																	<p>“The patient-specific implants and planning models enable me to approach complex reconstructions with confidence. The quality and accuracy are consistently excellent.”</p>
																</blockquote>
															</div>
															<div class="pbminfotech-box-author d-flex align-items-center">
																<div class="pbminfotech-box-img">
																	<div class="pbmit-featured-img-wrapper">
																		<div class="pbmit-featured-wrapper">
																			<img src="images/homepage-2/testimonial/f1.jpg" class="img-fluid" alt="" />
																		</div>
																	</div>
																</div>
																<div class="pbmit-auther-content">
																	<h3 class="pbminfotech-box-title">Dr. Priya Menon</h3>
																	<div class="pbminfotech-testimonial-detail">Maxillofacial Surgeon</div>
																</div>
															</div>
														</div>
													</div>
												</article>
												<article class="pbmit-testimonial-style-2 swiper-slide">
													<div class="pbminfotech-post-item">
														<div class="pbmit-box-content-wrap">
															<div class="pbminfotech-box-desc">
																<blockquote class="pbminfotech-testimonial-text">
																	<p>“Digital workflow integration and precision guides have elevated my practice. Curewith3D delivers reliable solutions that improve predictability and patient satisfaction.”</p>
																</blockquote>
															</div>
															<div class="pbminfotech-box-author d-flex align-items-center">
																<div class="pbminfotech-box-img">
																	<div class="pbmit-featured-img-wrapper">
																		<div class="pbmit-featured-wrapper">
																			<img src="images/homepage-2/testimonial/m2.jpg" class="img-fluid" alt="" />
																		</div>
																	</div>
																</div>
																<div class="pbmit-auther-content">
																	<h3 class="pbminfotech-box-title">Dr. Amit Patel</h3>
																	<div class="pbminfotech-testimonial-detail">Dental Implantologist</div>
																</div>
															</div>
														</div>
													</div>
												</article>
											</Slider>
										</div>
									</div>

								</div>
							</div>
						</div>
					</div>
				</section>




			</div>
		</>
	);
}
