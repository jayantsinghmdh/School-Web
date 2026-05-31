import React from 'react';
import './Blog.css';
import { Link } from 'react-router-dom';
import { Card } from 'react-bootstrap';
import Blog1Img from '../../utils/images/blog1-img.jpg';
import Blog2Img from '../../utils/images/blog2-img.jpg';
import Blog3Img from '../../utils/images/blog3-img.jpg';
import Blog4Img from '../../utils/images/blog4-img.jpg';
import Blog5Img from '../../utils/images/blog5-img.jpg';
import Blog6Img from '../../utils/images/blog6-img.jpg';
import Blog7Img from '../../utils/images/blog7-img.jpg';
import Blog8Img from '../../utils/images/blog8-img.jpg';
import Blog9Img from '../../utils/images/blog9-img.jpg';

const blogs = [
    {
        id: 1,
        img: [Blog1Img],
        title: 'Blog 1',
        description: 'हर बच्चे में विशेष प्रतिभा और क्षमताएँ होती हैं। सही मार्गदर्शन, प्रोत्साहन और शिक्षा के माध्यम से छात्र अपनी पूरी क्षमता का विकास कर सकते हैं। हमारा विद्यालय ऐसा वातावरण प्रदान करने के लिए समर्पित है जहाँ प्रत्येक छात्र सीख सके, आगे बढ़ सके और सफलता प्राप्त कर सके।'
    },
    {
        id: 2,
        img: [Blog2Img],
        title: 'Blog 2',
        description: 'शिक्षा एक सफल जीवन की नींव है। यह छात्रों को ज्ञान, कौशल और आत्मविश्वास प्रदान करती है। बी.एस. पैराडाइज़ स्कूल में हमारा विश्वास है कि गुणवत्तापूर्ण शिक्षा बच्चों को अपने सपनों को पूरा करने और समाज के विकास में योगदान देने के लिए सक्षम बनाती है।'
    },
    {
        id: 3,
        img: [Blog3Img],
        title: 'Blog 3',
        description: 'प्रौद्योगिकी ने शिक्षा के स्वरूप को बदल दिया है। स्मार्ट कक्षाएँ, डिजिटल संसाधन और इंटरैक्टिव शिक्षण उपकरण पढ़ाई को अधिक रोचक और प्रभावी बनाते हैं। तकनीक को अपनाकर छात्र भविष्य की चुनौतियों के लिए तैयार हो सकते हैं।'
    },
    {
        id: 4,
        img: [Blog4Img],
        title: 'Blog 4',
        description: 'खेल छात्रों के जीवन में महत्वपूर्ण भूमिका निभाते हैं। वे टीमवर्क, अनुशासन, नेतृत्व और धैर्य का विकास करते हैं। खेल गतिविधियों में नियमित भागीदारी छात्रों को स्वस्थ रखती है और उनके व्यक्तित्व के समग्र विकास में सहायता करती है।'
    },
    {
        id: 5,
        img: [Blog5Img],
        title: 'Blog 5',
        description: 'नियमित विद्यालय उपस्थिति शैक्षणिक सफलता के लिए आवश्यक है। जो छात्र नियमित रूप से कक्षाओं में उपस्थित रहते हैं, वे बेहतर प्रदर्शन करते हैं और सीखने की अच्छी आदतें विकसित करते हैं। विद्यालय का प्रत्येक दिन कुछ नया सीखने का अवसर होता है।'
    },
    {
        id: 6,
        img: [Blog6Img],
        title: 'Blog 6',
        description: 'हर उपलब्धि, चाहे छोटी हो या बड़ी, सम्मान की हकदार होती है। छात्रों की सफलता का उत्सव मनाने से उन्हें आगे बढ़ने की प्रेरणा मिलती है और अन्य छात्रों को भी उत्कृष्टता प्राप्त करने का उत्साह मिलता है। हमारा विद्यालय प्रत्येक छात्र की उपलब्धियों पर गर्व करता है।'
    },
    {
        id: 8,
        img: [Blog8Img],
        title: 'Blog 8',
        description: 'शिक्षा केवल पुस्तकों और कक्षाओं तक सीमित नहीं है। शैक्षणिक भ्रमण, विज्ञान प्रदर्शनी, खेल प्रतियोगिताएँ और सांस्कृतिक कार्यक्रम छात्रों को व्यावहारिक ज्ञान और वास्तविक जीवन का अनुभव प्रदान करते हैं।'
    },
    {
        id: 9,
        img: [Blog9Img],
        title: 'Blog 9',
        description: 'बच्चों की शिक्षा में माता-पिता की महत्वपूर्ण भूमिका होती है। उनका प्रोत्साहन, सहयोग और सहभागिता छात्रों में आत्मविश्वास बढ़ाती है और उन्हें सफलता प्राप्त करने में मदद करती है। अभिभावकों और शिक्षकों का सहयोग एक बेहतर शिक्षण वातावरण तैयार करता है।'
    },
];

function Blog() {
  return (
    <div className='blog-page'>
        <header className='height-75'>
            <div className='container h-100 d-flex flex-column align-items-center justify-content-center text-light'>
                <h1 className='text-center fw-semibold'>Blog</h1>
                <p className='text-center w-75 mb-5'>बी.एस. पैराडाइज़ स्कूल में हम गुणवत्तापूर्ण शिक्षा और विद्यार्थियों के सर्वांगीण विकास के लिए प्रतिबद्ध हैं। हमारा उद्देश्य छात्रों को ज्ञान, अनुशासन और नैतिक मूल्यों से सशक्त बनाना है। अनुभवी शिक्षकों और सकारात्मक शिक्षण वातावरण के माध्यम से हम प्रत्येक छात्र को उसके उज्ज्वल भविष्य के लिए तैयार करते हैं।</p>
            </div>
        </header>

        <div className='bg-body-tertiary py-5'>
            <div className="container">
                <div className="row g-4">
                    {blogs.map((blog) => (
                        <div key={blog.id} className='col-md-6 col-lg-4'>
                            <Link to="/blog" className='text-decoration-none'>
                                <Card className='h-100 shadow scale-hover-effect bg-dark text-light border-0'>
                                    <Card.Img variant="top" src={blog.img} />
                                    <Card.Body className='p-md-5 d-flex flex-column align-items-center'>
                                        <Card.Title className='fs-2 mb-4'>{blog.title}</Card.Title>
                                        <Card.Text className='text-center'>{blog.description}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  )
}

export default Blog;