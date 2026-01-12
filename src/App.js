
import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import "./index.css"

import Navheader from "./component/navbar";
import Header from "./component/header";
import Skill from "./component/skills";
import ProjectsSection from "./component/projects";
import Footer from "./component/footer";

function App() {
  return (
    <Router>
     
        {/* الهيدر بتاع الناف */}
       
    
          

             <Navheader />
            <Header />
            <Skill />
            <ProjectsSection />
            <Footer/>
       {/* /////////////////////////////////footer////////////////////// */}
    
       
   
    </Router>
  );
}

export default App;
