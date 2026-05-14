import React from "react";
import { Container, Row, Col, Card, CardBody, Badge } from "reactstrap";
import { Code, Database, ExternalLink } from "lucide-react";

const About = () => {
  const developers = [
    {
      name: "Saif Awadh Al Saadi",
      role: "Frontend Developer",
      contributions: [
        "Built the responsive React dashboard",
        "Integrated Redux for state management",
        "Designed the visual theme",
        "Implemented location-based features"
      ],
      icon: <Code size={40} className="text-orange mb-3" />
    },
    {
      name: "Imaduddin Said Al Naeemi",
      role: "Backend Developer",
      contributions: [
        "Designed the MongoDB schema",
        "Developed the Express API and Auth system",
        "Built the automated email scheduler",
        "Configured security and JWT integration"
      ],
      icon: <Database size={40} className="text-orange mb-3" />
    }
  ];

  const references = [
    { name: "React", url: "https://react.dev/" },
    { name: "Redux Toolkit", url: "https://redux-toolkit.js.org/" },
    { name: "Reactstrap Components", url: "https://reactstrap.github.io/" },
    { name: "React Hot Toast", url: "https://react-hot-toast.com/" },
    { name: "Lucide Icons", url: "https://lucide.dev/" },
    { name: "Geo IPify", url: "https://www.ipify.org/" },
    { name: "Node.js API Reference", url: "https://nodejs.org/api/" },
    { name: "Express API Reference", url: "https://expressjs.com/" },
    { name: "MongoDB Manual", url: "https://www.mongodb.com/docs/manual/" },
    { name: "Mongoose", url: "https://mongoosejs.com/" },
    { name: "Nodemailer", url: "https://nodemailer.com/" },
    { name: "Node-Cron", url: "https://www.npmjs.com/package/node-cron" },
    { name: "Moment.js", url: "https://momentjs.com/" }
  ];

  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h1 className="font-weight-bold display-4" style={{ color: "#ff8c00" }}>About the Developers</h1>
        <p className="text-muted lead">The passionate duo behind the RemindMe project.</p>
      </div>

      <Row className="justify-content-center mb-5">
        {developers.map((dev, index) => (
          <Col md="5" key={index} className="mb-4">
            <Card className="border-0 shadow-sm h-100 text-center hover-card p-3">
              <CardBody>
                <div>
                  {dev.icon}
                </div>
                <h3 className="font-weight-bold mb-1">{dev.name}</h3>
                <Badge color="warning" className="mb-4 px-3 py-2 rounded-pill" style={{ backgroundColor: "#ff8c00" }}>
                  {dev.role}
                </Badge>
                <div className="text-left">
                  <h6 className="text-muted small uppercase font-weight-bold mb-3">Key Contributions:</h6>
                  <ul className="list-unstyled">
                    {dev.contributions.map((item, i) => (
                      <li key={i} className="mb-2 d-flex align-items-start">
                        <span className="mr-2 text-orange">•</span>
                        <span className="text-muted small">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="justify-content-center">
        <Col md="8">
          <Card className="border-0 shadow-sm p-4 bg-light">
            <CardBody>
              <h4 className="font-weight-bold mb-4 text-center">Project References</h4>
              <Row>
                {references.map((ref, index) => (
                  <Col md="6" key={index} className="mb-3">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="d-flex align-items-center p-2 bg-white rounded border text-decoration-none text-dark hover-link"
                    >
                      <ExternalLink size={16} className="mr-2 text-orange" />
                      <span>{ref.name}</span>
                    </a>
                  </Col>
                ))}
              </Row>
            </CardBody>
          </Card>
        </Col>
      </Row>

      <style>
        {`
          .text-orange { color: #ff8c00; }
          .hover-card:hover { transform: translateY(-5px); transition: 0.3s; }
          .hover-link:hover { border-color: #ff8c00 !important; color: #ff8c00 !important; transition: 0.2s; }
        `}
      </style>
    </Container>
  );
};

export default About;
