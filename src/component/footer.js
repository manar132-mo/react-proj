import React from "react";
import {  Nav, Row, Col, Navbar,  Container } from 'react-bootstrap';
import "./project.css" ;
import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {  faFacebook ,faInstagram,faLinkedin ,faGithub} from '@fortawesome/free-brands-svg-icons';
import { HashLink as Link } from "react-router-hash-link";

const Footer =()=>{
    return(
        <Container fluid className="foot">
          <Row>
            <Col sm={12} lg={6}>  <Navbar.Brand href="#home"  className="logo"> <Nav.Link as={Link} smooth to="#home">portfolio</Nav.Link> </Navbar.Brand></Col>
            <Col sm={12} lg={6}>
            <div className="f-icon">
            <Nav.Link href="#link"> <FontAwesomeIcon icon={faFacebook}/></Nav.Link>
            <Nav.Link href="#link"><FontAwesomeIcon icon={faInstagram}/></Nav.Link>
            <Nav.Link href="#link"><FontAwesomeIcon icon={faLinkedin}/></Nav.Link>
            <Nav.Link href="#link"><FontAwesomeIcon icon={faGithub}/></Nav.Link>
            </div>
            </Col>
          </Row>
        </Container>
    )
}

export default Footer;