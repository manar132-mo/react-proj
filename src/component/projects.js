import {React , useEffect, useState}  from "react";
import { Tabs, Nav,Tab, Row, Col, Card, Button, Modal, Navbar, Form, Container } from 'react-bootstrap';
import "./project.css" ;
import 'bootstrap/dist/css/bootstrap.min.css';
import img from "../img/img10.webp";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {  faFacebook ,faInstagram,faLinkedin ,faGithub} from '@fortawesome/free-brands-svg-icons';

const projectData = [
    {
        id:1,
        projectNum : "project1",
        projecttitle : "medical",
        projectDescribe : "project with simple html and css",
        imgurl: "proj1.png",
        url: "https://manar132-mo.github.io/medical-project/"
       
    },
     {
        id:2,
        projectNum : "project2",
        projecttitle : "cloth store",
        projectDescribe : "project with simple html5 and css3",
        imgurl: "proj2.png",
        url: "https://manar132-mo.github.io/cloths-store/"
     
    },
    {
        id:3,
        projectNum : "project3",
        projecttitle : "tourproject",
        projectDescribe : "project with simple html and css and bootstrap",
        imgurl: "proj3.png",
        url: "https://manar132-mo.github.io/tour-company/"
     
      },
      {
        id:4,
        projectNum : "project1",
        projecttitle : "e-commerce",
        projectDescribe : "project with simple html, css,bootstrap , javascript",
        imgurl: "proj4.png",
        url: " https://manar132-mo.github.io/E-commerce/"
     
     },
]

 const ProjectsSection=()=>{
  
    

    return(
        <>

        <div className="con" id="projects">
        <h3>MY PROJECTS</h3>
        <p>MY name is manar mohammed , live in assuit city , there are some of my projects</p>
          <Tabs
            defaultActiveKey="profile"
            id="justify-tab-example"
            className="mb-3  item-section"
            justify
          >
            <Tab eventKey="1st section" title="1st section">

           <section className="sec-cont">
       
    
   
             <Row>
 { projectData.map((item) => (
   
      <Col sm={12} md={6} lg={4}>
        <Card className="text-white project-card">
         <Card.Img src={require(`../img/${item.imgurl}`)} alt="Card image" className="img"/>
          <Card.ImgOverlay className="sec-info ">
            <Card.Title>{item.projecttitle}</Card.Title>
            <Card.Text>{item.projectDescribe}</Card.Text>
           <Card.Text>
            <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ color: 'white', textDecoration: 'underline' }}>
              View Project
            </a>
          </Card.Text>
          </Card.ImgOverlay>
        </Card>
      </Col>

  ))}
      </Row>


                      

                 {/* <Col sm={12} md={6} lg={4}>
               <Card className="bg-dark text-white project-card">
                 <Card.Img src="" alt="Card image" />
                 <Card.ImgOverlay>
                   <Card.Title>Card title</Card.Title>
                   <Card.Text>
                     This is a wider card with supporting text below as a natural lead-in
                     to additional content. This content is a little bit longer.
                   </Card.Text>
                   <Card.Text>Last updated 3 mins ago</Card.Text>
                 </Card.ImgOverlay>
               </Card>
                    </Col>
               <Col sm={12} md={6} lg={4}>
               <Card className="bg-dark text-white project-card">
                 <Card.Img src="" alt="Card image" />
                 <Card.ImgOverlay>
                   <Card.Title>Card title</Card.Title>
                   <Card.Text>
                     This is a wider card with supporting text below as a natural lead-in
                     to additional content. This content is a little bit longer.
                   </Card.Text>
                   <Card.Text>Last updated 3 mins ago</Card.Text>
                 </Card.ImgOverlay>
               </Card>
               </Col>
               <Col sm={12} md={6} lg={4}>
               <Card className="bg-dark text-white project-card">
                 <Card.Img src="" alt="Card image" />
                 <Card.ImgOverlay>
                   <Card.Title>Card title</Card.Title>
                   <Card.Text>
                     This is a wider card with supporting text below as a natural lead-in
                     to additional content. This content is a little bit longer.
                   </Card.Text>
                   <Card.Text>Last updated 3 mins ago</Card.Text>
                 </Card.ImgOverlay>
               </Card>
               </Col> */}
               {/* </Row> */}
        </section>
            </Tab>
            {/* 2nd section */}

            <Tab eventKey="2nd section" title="2nd section">
             <Container flued>
             <Row>
             <Col sm={12} md={6}>
                <img src={img}  className="form-img"/>
             </Col>
             <Col sm={12} md={6}>
               <Form className="form">
                <Row>
                <Col sm={12} md={6}><Form.Control type="text" placeholder="First Name"className="form-style"  /></Col>
                 <Col sm={12} md={6}><Form.Control type="text" placeholder="Last Name"className="form-style" /></Col>
                 <Col sm={12} md={6}><Form.Control type="email" placeholder="Enter email" className="form-style" /></Col>
                 <Col sm={12} md={6}><Form.Control type="number" placeholder="Phone" className="form-style" /></Col>
                 <Col sm={12} md={12}><Form.Control type="message" placeholder="Message" className="form-style mes" /></Col>
                <Col sm={12} md={12}>
                    <Button variant="primary" type="submit">  Submit</Button>
                </Col>
                </Row>
               </Form>
             </Col>
             </Row>
             </Container>
            </Tab>
            <Tab eventKey="3rd section" title="3rd section">
             <Container flued>
             <Row>
             <Col sm={12} md={6}>
                <img src={img}  className="form-img"/>
             </Col>
             <Col sm={12} md={6}>
               <Form className="form">
                <Row>
                <Col sm={12} md={6}><Form.Control type="text" placeholder="First Name"className="form-style"  /></Col>
                 <Col sm={12} md={6}><Form.Control type="text" placeholder="Last Name"className="form-style" /></Col>
                 <Col sm={12} md={6}><Form.Control type="email" placeholder="Enter email" className="form-style" /></Col>
                 <Col sm={12} md={6}><Form.Control type="number" placeholder="Phone" className="form-style" /></Col>
                 <Col sm={12} md={12}><Form.Control type="message" placeholder="Message" className="form-style mes" /></Col>
                <Col sm={12} md={12}>
                    <Button variant="light" type="submit">Send</Button>
                </Col>
                </Row>
               </Form>
             </Col>
             </Row>
             </Container>
             </Tab>
             
          </Tabs>
              
              <div className="content">
              <Row className="row" >
                <Col sm={12} lg={6}>
                <h3 className="text" >See my projects at once & Leave here your e-mailAddress</h3>
                </Col>
                <Col sm={12} lg={6}>
               <div className="form-mail"      placeholder="entre e-mail">
                 <Button variant="light" type="submit" className="btn-mail"> Submit</Button>
               </div>
                </Col>
              </Row>
             </div>
            

        </div>

        {/* 
        ///////////////////////////////////////////////////////////////// */}

        
        </>
   )
 }

export default ProjectsSection;