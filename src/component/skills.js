import {React , useEffect, useState}  from "react";
import{Container , Carousel , Row, Col } from "react-bootstrap";
import "./skills.css";


const skillsData = [
  { name: "FrontEnd Development", percent: 90 },
  { name: "HTML5", percent: 95 },
  { name: "CSS3", percent: 90 },
  { name: "JavaScript ES6+", percent: 85 },
  { name: "Bootstarp", percent: 90 },
  { name: "React JS", percent: 80 },
];

const Skill  =() => {
 const [progress, setProgress] = useState(skillsData.map(() => 0));

  // تقسيم البيانات كل 3 عناصر في سلايد واحد
  const groupedSkills = [];
  for (let i = 0; i < skillsData.length; i += 3) {
    groupedSkills.push(skillsData.slice(i, i + 3));
  }

  useEffect(() => {
    const intervals = skillsData.map((skill, index) => {
      let value = 0;
      return setInterval(() => {
        if (value < skill.percent) {
          value++;
          setProgress((prev) =>
            prev.map((p, i) => (i === index ? value : p))
          );
        }
      }, 20);
    });

  return () => intervals.forEach(clearInterval);
  }, []);

    return(
    <>
    <div className="c" >
       <section id="skills" className="skills-section text-center py-5"  >
      <Container>
        <h2 className="fw-bold mb-3">Skills</h2>
        <p className="text-secondary mb-5">You Can See My Skills Here</p>

        <Carousel
          indicators={false}
          controls={true}
          interval={3000}
          pause="hover"
          className="skills-carousel"
        >
             {groupedSkills.map((group, groupIndex) => (
            <Carousel.Item key={groupIndex}>
              <Row className="justify-content-center">
                {group.map((skill, index) => {
                  const globalIndex = groupIndex * 3 + index;
                  return (
                    <Col
                      key={globalIndex}
                      xs={12}
                      sm={6}
                      md={4}
                      className="d-flex flex-column align-items-center mb-4"
                    >
                      <div
                        className="outer-circle d-flex justify-content-center align-items-center"
                        style={{
                          background: `conic-gradient(#7b2ff7 ${
                            progress[globalIndex] * 3.6
                          }deg, #222 ${progress[globalIndex] * 3.6}deg)`,
                        }}
                      >
                        <div className="inner-circle d-flex justify-content-center align-items-center">
                          <span className="fs-4 fw-semibold">
                            {progress[globalIndex]}%
                          </span>
                        </div>
                      </div>
                      <p className="mt-3 text-light">{skill.name}</p>
                    </Col>
                  );
                })}
              </Row>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>
    </div>
    </>
    
);
}

export default Skill;