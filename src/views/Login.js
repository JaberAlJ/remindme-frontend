import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { login, reset } from "../features/auth/authSlice";
import { loginSchema } from "../validations/loginSchema";
import toast from "react-hot-toast";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Form,
  FormGroup,
  Label,
  Button
} from "reactstrap";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, isLoading, isSuccess } = useSelector(
    (state) => state.auth
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  useEffect(() => {
    if (isSuccess || user) {
      navigate("/dashboard");
    }
    return () => dispatch(reset());
  }, [user, isSuccess, navigate, dispatch]);

  const onSubmit = (data) => {
    toast.promise(
      dispatch(login(data)).unwrap(),
      {
        loading: 'Authenticating...',
        success: <b>Welcome back!</b>,
        error: (err) => <b>{err || "Login failed"}</b>,
      }
    );
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md="5">
          <Card className="shadow-sm border-0">
            <CardBody className="p-5">
              <h2 className="text-center mb-4 font-weight-bold text-dark">Welcome Back</h2>
              <Form onSubmit={handleSubmit(onSubmit)}>
                <FormGroup>
                  <Label className="form-label">Email Address</Label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    {...register("email")}
                    className={`form-input ${errors.email ? "is-invalid" : ""}`}
                  />
                  {errors.email && <p className="error-message">{errors.email.message}</p>}
                </FormGroup>
                <FormGroup className="mb-4">
                  <Label className="form-label">Password</Label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    {...register("password")}
                    className={`form-input ${errors.password ? "is-invalid" : ""}`}
                  />
                  {errors.password && <p className="error-message">{errors.password.message}</p>}
                </FormGroup>
                <Button className="btn-orange btn-block py-2 font-weight-bold shadow-sm" type="submit" disabled={isLoading}>
                  {isLoading ? "Authenticating..." : "Log In"}
                </Button>
              </Form>
              <div className="text-center mt-4">
                <small className="text-muted">
                  Don't have an account? <Link to="/register" className="text-orange font-weight-bold" style={{ color: "#ff8c00" }}>Sign Up</Link>
                </small>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
