import React from 'react';
import './ChooseSection.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrophy, faFaceSmile, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { Card } from 'react-bootstrap';

function ChooseSection() {
  return (
    <div className='choose-section'>
        <div className="container">
            <h2 className='text-center mb-5'>Why choose B.S. Paradise School?</h2>
            <div className='row g-4'>
                <div className='col-lg-4'>
                    <Card className='d-flex align-items-center border-0 h-100'>
                        <div className='mt-3'>
                            <FontAwesomeIcon icon={faTrophy} />
                        </div>
                        <Card.Body>
                            <Card.Title className='text-center mb-3'>
                                2 trophies received
                            </Card.Title>
                            <Card.Text className='text-center'>
                                B.S. Paradise School takes pride in its students' academic achievements, extracurricular success, and the unwavering commitment of its teachers to delivering quality education and holistic development.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </div>
                <div className='col-lg-4'>
                    <Card className='d-flex align-items-center border-0 h-100'>
                        <div className='mt-3'>
                            <FontAwesomeIcon icon={faFaceSmile} />
                        </div>
                        <Card.Body>
                            <Card.Title className='text-center mb-3'>
                                We keep our students happy
                            </Card.Title>
                            <Card.Text className='text-center'>
                                We always strive to keep our students happy, we motivate them as we know best so that they are very good at school and they like studying at our School.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </div>
                <div className='col-lg-4'>
                    <Card className='d-flex align-items-center border-0 h-100'>
                        <div className='mt-3'>
                            <FontAwesomeIcon icon={faLocationDot} />
                        </div>
                        <Card.Body>
                            <Card.Title className='text-center mb-3'>
                                Quality Education in Gopalganj
                            </Card.Title>
                            <Card.Text className='text-center'>
                                B.S. Paradise School, Nechua Jalalpur, Gopalganj (Bihar) has been dedicated to providing quality education and shaping young minds. Our school focuses on academic excellence, character development, and preparing students for a successful future.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ChooseSection;