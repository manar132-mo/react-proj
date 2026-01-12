import React from "react";
import { HashLink as Link } from "react-router-hash-link";
import{Container,Form,Nav , Navbar ,Button  } from "react-bootstrap";
import './nav.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {  faFacebook ,faInstagram,faLinkedin ,faGithub} from '@fortawesome/free-brands-svg-icons';




const Navheader = ()=>{
    return(
    
    <Navbar expand="lg" className="  nav-c">
      <Container>
        <Navbar.Brand href="#home"  className="logo"> portfolio</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto  nav-ul">
             <Nav.Link as={Link} smooth to="#home">Home</Nav.Link>
             <Nav.Link as={Link} smooth to="#skills">Skills</Nav.Link>
            <Nav.Link as={Link} smooth to="#projects">Projects</Nav.Link>
            <Nav.Link href="#link"> <FontAwesomeIcon icon={faFacebook}/></Nav.Link>
            <Nav.Link href="#link"><FontAwesomeIcon icon={faInstagram}/></Nav.Link>
            <Nav.Link href="#link"><FontAwesomeIcon icon={faLinkedin}/></Nav.Link>
            <Nav.Link href="#link"><FontAwesomeIcon icon={faGithub}/></Nav.Link>
           <Button variant="outline-secondary">Lets Contact</Button>
          
           
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
 
    )
}

export default Navheader;