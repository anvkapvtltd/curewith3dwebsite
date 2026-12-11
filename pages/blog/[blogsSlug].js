import Head from "next/head"
import Image from "next/image"
import Link from "next/link"
// import React from "react"
import moment from "moment"
import React, { useState } from "react"

/* =========================
   SERVER SIDE PROPS
========================= */
export async function getServerSideProps(context) {
  try {
    const posturl = context.params.blogsSlug

    const [postRes, recentRes] = await Promise.all([
      fetch(
        `https://wordpress-1457894-6050110.cloudwaysapps.com/wp-json/wp/v2/posts?slug=${posturl}&_embed`
      ),
      fetch(
        "https://wordpress-1457894-6050110.cloudwaysapps.com/wp-json/wp/v2/posts?_embed&categories_exclude=8&per_page=10"
      ),
    ])

    const postData = await postRes.json()
    const recentData = await recentRes.json()

    if (!postData || postData.length === 0) {
      return {
        notFound: true,
      }
    }

    return {
      props: {
        posts: postData[0],
        posts5: recentData || [],
      },
    }
  } catch (error) {
    console.log("SERVER ERROR:", error)

    return {
      notFound: true,
    }
  }
}

/* =========================
   COMPONENT
========================= */
const SingleBlog = ({ posts, posts5 }) => {
  const [openFaq, setOpenFaq] = useState(0);

  // WordPress meta se FAQ (Code Snippets wale meta box se save hua data)
  const faqs = (posts?.meta?.blog_faqs || []).filter(
    (f) => f && f.question && f.answer
  )

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: posts.title.rendered,
        description: posts.yoast_head_json.description,
        image: posts?.yoast_head_json?.og_image?.[0]?.url,
        author: { "@type": "Person", name: "Nishu Negi" },
        publisher: {
          "@type": "Organization",
          name: "Curewith3D",
          logo: {
            "@type": "ImageObject",
            url: "https://www.curewith3d.com/images/logo.svg",
          },
        },
        datePublished: posts.date,
        dateModified: posts.modified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `https://www.curewith3d.com/blog/${posts.slug}`,
        },
      },
      {
        "@type": "MedicalWebPage",
        name: posts.title.rendered,
        url: `https://www.curewith3d.com/blog/${posts.slug}`,
        about: { "@type": "MedicalTherapy", name: posts.title.rendered },
        lastReviewed: "2026-06-18",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.curewith3d.com/" },
          { "@type": "ListItem", position: 2, name: "Blogs", item: "https://www.curewith3d.com/blog" },
          {
            "@type": "ListItem",
            position: 3,
            name: posts.title.rendered,
            item: `https://www.curewith3d.com/blog/${posts.slug}`,
          },
        ],
      },
      // FAQ schema: sirf tab add hoga jab FAQ ho
      ...(faqs.length
        ? [
          {
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: f.answer.replace(/<[^>]*>/g, ""),
              },
            })),
          },
        ]
        : []),
    ],
  }

  return (
    <>
      <Head>
        <title>{posts?.title?.rendered || "Blog"} - Curewith3D</title>

        <meta
          name="description"
          content={posts?.yoast_head_json?.og_description || "Curewith3D Blog"}
        />

        <link rel="icon" href="/favicon.ico" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

      <div className="page-content">
        <section className="site-content blog-details">
          <div className="container">
            <div className="row">
              {/* LEFT CONTENT */}
              <div className="col-md-12 col-xl-9 blog-left-col">
                <article>
                  <div className="post blog-classic">
                    {/* FEATURE IMAGE */}
                    <div className="pbmit-img-wrapper">
                      <div className="pbmit-featured-img-wrapper">
                        <div className="pbmit-featured-wrapper">
                          <Image
                            src={posts?.yoast_head_json?.og_image?.[0]?.url || "/placeholder.jpg"}
                            alt={posts?.title?.rendered || "Blog Image"}
                            width={1200}
                            height={630}
                            className="ajimgfull"
                            priority
                          />
                        </div>
                      </div>
                    </div>

                    {/* BLOG CONTENT */}
                    <div className="pbmit-blog-classic-inner">
                      {/* META */}
                      <div className="pbmit-blog-meta pbmit-blog-meta-top">
                        {/* AUTHOR */}
                        <span className="pbmit-meta pbmit-meta-author">
                          <i className="pbmit-base-icon-user-3"></i>
                          by{" "}
                          <Link href="/" className="pbmit-author-link">
                            {posts?.yoast_head_json?.author || "Admin"}
                          </Link>
                        </span>

                        {/* DATE */}
                        <span className="pbmit-meta pbmit-meta-date">
                          <i className="pbmit-base-icon-calendar-3"></i>
                          <time className="entry-date published" dateTime={posts?.date}>
                            {moment(posts?.date).format("MMMM DD YYYY")}
                          </time>
                        </span>
                      </div>

                      {/* TITLE + CONTENT */}
                      <div className="pbmit-entry-content">
                        <h1 className="bloghhh">{posts?.title?.rendered}</h1>

                        <div
                          dangerouslySetInnerHTML={{
                            __html: posts?.content?.rendered || "",
                          }}
                        />

                        {/* ================= FAQ ================= */}
                        {faqs.length > 0 && (
                          <section className="section-lg pt-10 pb-50 pbmit-bg-color-light">
                            <div className="">
                              <div className="pbmit-heading-subheading animation-style2 mb-30">
                                {/* <h4 className="">Frequently Asked Questions</h4> */}
                                <h4 className="">FAQs</h4>
                              </div>
                              <div className="row g-3">
                                {faqs.map((f, i) => (
                                  <div className="col-md-12" key={i}>
                                    <div
                                      className={`cx-faq-item ${openFaq === i ? "active" : ""}`}
                                      onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                                    >
                                      <div className="cx-faq-question">
                                        <span>{f.question}</span>
                                        <span className="cx-faq-toggle">{openFaq === i ? "−" : "+"}</span>
                                      </div>
                                      {openFaq === i && (
                                        <div
                                          className="cx-faq-answer"
                                          dangerouslySetInnerHTML={{ __html: f.answer }}
                                        />
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </section>
                        )}

                        {/* FAQ SECTION */}
                        {/* {faqs.length > 0 && (
                          <div className="faq-area pt-20 pb-30">
                            <div className="site-heading mb-3 ">
                              <h2 className=" my-3 pb-20">
                                FAQs
                              </h2>
                            </div>

                            <div className="accordion" id="blogFaqAccordion">
                              {faqs.map((faq, i) => (
                                <div className="accordion-item" key={i}>
                                  <h2 className="accordion-header" id={`blogFaqHeading${i}`}>
                                    <button
                                      className={`accordion-button ${i === 0 ? "" : "collapsed"}`}
                                      type="button"
                                      data-bs-toggle="collapse"
                                      data-bs-target={`#blogFaqCollapse${i}`}
                                      aria-expanded={i === 0 ? "true" : "false"}
                                      aria-controls={`blogFaqCollapse${i}`}
                                    >
                                      <span><i className="far fa-question"></i></span> {faq.question}
                                    </button>
                                  </h2>
                                  <div
                                    id={`blogFaqCollapse${i}`}
                                    className={`accordion-collapse collapse ${i === 0 ? "show" : ""}`}
                                    aria-labelledby={`blogFaqHeading${i}`}
                                    data-bs-parent="#blogFaqAccordion"
                                  >
                                    <div
                                      className="accordion-body"
                                      dangerouslySetInnerHTML={{ __html: faq.answer }}
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )} */}
                      </div>
                    </div>
                  </div>
                </article>
              </div>

              {/* RIGHT SIDEBAR */}
              <div className="col-md-12 col-xl-3 blog-right-col">
                <aside className="sidebar">
                  {/* RECENT POSTS */}
                  <aside className="widget widget-recent-post">
                    <h2 className="widget-title">Recent Blogs</h2>

                    <ul className="recent-post-list">
                      {posts5?.map((post) => (
                        <li key={post.id} className="recent-post-list-li">
                          {/* IMAGE */}
                          <Link href={`/blog/${post.slug}`} className="recent-post-thum">
                            <Image
                              src={post?.yoast_head_json?.og_image?.[0]?.url || "/placeholder.jpg"}
                              alt={post?.title?.rendered || "Recent Blog"}
                              width={150}
                              height={100}
                              className="img-fluid"
                              loading="lazy"
                            />
                          </Link>

                          {/* CONTENT */}
                          <div className="pbmit-rpw-content">
                            <span className="pbmit-rpw-title">
                              <Link href={`/blog/${post.slug}`}>
                                {post?.title?.rendered}
                              </Link>
                            </span>

                            <span className="pbmit-rpw-date">
                              {moment(post?.date).format("MMMM DD YYYY")}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </aside>

                  {/* CONTACT BOX */}
                  <aside className="widget pbmit-service-ad">
                    <div className="pbmit-service-ads">
                      <div className="pbmit-ads-call">Call +91-920-555-98-04</div>

                      <h4 className="pbmit-ads-subtitle">How We Can</h4>

                      <h3 className="pbmit-ads-title">Help You</h3>

                      <div className="pbmit-ads-btn">
                        <a href="tel:+919205559804">
                          <span className="pbmit-button-text">Contact us Now</span>
                        </a>
                      </div>
                    </div>
                  </aside>
                </aside>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default SingleBlog