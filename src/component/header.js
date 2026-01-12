import React from "react";
import '../App.css';
import headerimg from '../img/header pic.png';
import{Container,Form,Nav , Navbar ,Button, Row  } from "react-bootstrap";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquareArrowUpRight } from "@fortawesome/free-solid-svg-icons";

const Header=()=>{
    return(
        <>
        <Container  fluid  className="cont">
            <Row className="head-cont" >

                <div className="col-lg-6 col-12  "> 
                    <h3  className="head-p">Welcome All In My Portfolio</h3>
                    <p className="p-1"> Hi! I'm Manar Mohamed Gaber , front end Developer</p>
                     <p>Hello everyone i have experiance 8 month in web developement</p>
                     <Button className="p-2"> Lets Connect <FontAwesomeIcon className="icon" icon={faSquareArrowUpRight}/></Button>
                </div>
                <div className="col-lg-6 col-12 h-cont"> 
                    <img src={headerimg} className="h-img"/>

                </div>
            </Row>
        </Container>
        </>
    
    

    )
}

export default Header;