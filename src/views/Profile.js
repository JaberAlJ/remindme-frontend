import React from "react";
import { useSelector } from "react-redux";
import { Container, Row, Col, Card, CardBody } from "reactstrap";
import { Mail, Calendar, User } from "lucide-react";
import moment from "moment";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  if (!user) return null;

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md="6">
          <Card className="border-0 shadow-sm text-center p-4">
            <CardBody>
              <div
                className="rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center text-white shadow"
                style={{
                  width: "100px",
                  height: "100px",
                  backgroundColor: "#ff8c00",
                  fontSize: "2.5rem",
                }}
              >
                <User size={48} />
              </div>
              <h2 className="font-weight-bold mb-1">{user.user.name}</h2>
              <p className="text-muted mb-4">{user.user.email}</p>

              <hr className="my-4" />

              <Row className="text-left mt-4 px-3">
                <Col xs="12" className="mb-3">
                  <div className="d-flex align-items-center p-3 bg-light rounded">
                    <Mail className="text-orange mr-3" size={20} color="#ff8c00" />
                    <div>
                      <small className="text-muted d-block font-weight-bold uppercase" style={{ fontSize: '0.65rem' }}>Email Address</small>
                      <strong>{user.user.email}</strong>
                    </div>
                  </div>
                </Col>
                <Col xs="12">
                  <div className="d-flex align-items-center p-3 bg-light rounded">
                    <Calendar className="text-orange mr-3" size={20} color="#ff8c00" />
                    <div>
                      <small className="text-muted d-block font-weight-bold uppercase" style={{ fontSize: '0.65rem' }}>Member Since</small>
                      <strong>{moment(user.user.createdAt).format("MMMM DD, YYYY")}</strong>
                    </div>
                  </div>
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;
