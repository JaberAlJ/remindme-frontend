import React from "react";
import { Container, Row, Col, Button } from "reactstrap";
import { Link } from "react-router-dom";
import { CheckCircle, Clock, Calendar } from "lucide-react";

const Landing = () => {
  return (
    <Container className="text-center py-5">
      <Row className="justify-content-center">
        <Col md="8">
          <h1 className="display-3 font-weight-bold mb-4" style={{ color: "#ff8c00" }}>
            Never Forget a Task Again
          </h1>
          <p className="lead text-muted mb-5">
            The simplest way to manage your personal and professional reminders.
            Stay organized, meet deadlines, and live a stress-free life.
          </p>
          <div className="mb-5">
            <Link to="/register">
              <Button className="btn-orange btn-lg px-5 py-3 mr-3 shadow-sm border-0">Get Started for Free</Button>
            </Link>
          </div>
          <Row className="mt-5 pt-5">
            <Col md="4">
              <div className="mb-3 d-flex justify-content-center">
                <div className="rounded-circle bg-white p-3 shadow-sm">
                  <Clock size={32} color="#ff8c00" />
                </div>
              </div>
              <h4 className="font-weight-bold">Timed Alerts</h4>
              <p className="text-muted small">Receive notifications exactly when you need them.</p>
            </Col>
            <Col md="4">
              <div className="mb-3 d-flex justify-content-center">
                <div className="rounded-circle bg-white p-3 shadow-sm">
                  <Calendar size={32} color="#ff8c00" />
                </div>
              </div>
              <h4 className="font-weight-bold">Recurring Tasks</h4>
              <p className="text-muted small">Daily, weekly, or monthly? We've got you covered.</p>
            </Col>
            <Col md="4">
              <div className="mb-3 d-flex justify-content-center">
                <div className="rounded-circle bg-white p-3 shadow-sm">
                  <CheckCircle size={32} color="#ff8c00" />
                </div>
              </div>
              <h4 className="font-weight-bold">Priority Levels</h4>
              <p className="text-muted small">Focus on what's important with color-coded priorities.</p>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Landing;
