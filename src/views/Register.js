import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { register as registerUser, reset } from "../features/auth/authSlice";
import { registerSchema } from "../validations/registerSchema";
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

const Register = () => {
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
    resolver: yupResolver(registerSchema),
  });

  useEffect(() => {
    if (isSuccess || user) {
      navigate("/dashboard");
    }
    return () => dispatch(reset());
  }, [user, isSuccess, navigate, dispatch]);

  const onSubmit = (data) => {
    toast.promise(
      dispatch(registerUser(data)).unwrap(),
      {
        loading: 'Creating your account...',
        success: <b>Account created successfully!</b>,
        error: (err) => <b>{err || "Registration failed"}</b>,
      }
    );
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md="5">
          <Card className="shadow-sm border-0">
            <CardBody className="p-5">
              <h2 className="text-center mb-4 font-weight-bold text-dark">Create Account</h2>
              <Form onSubmit={handleSubmit(onSubmit)}>
                <FormGroup>
                  <Label className="form-label">Full Name</Label>
                  <input
                    type="text"
                    {...register("name")}
                    placeholder="John Doe"
                    className={`form-input ${errors.name ? "is-invalid" : ""}`}
                  />
                  {errors.name && <p className="error-message">{errors.name.message}</p>}
                </FormGroup>
                <FormGroup>
                  <Label className="form-label">Email Address</Label>
                  <input
                    type="email"
                    {...register("email")}
                    placeholder="name@example.com"
                    className={`form-input ${errors.email ? "is-invalid" : ""}`}
                  />
                  {errors.email && <p className="error-message">{errors.email.message}</p>}
                </FormGroup>
                <FormGroup>
                  <Label className="form-label">Password</Label>
                  <input
                    type="password"
                    {...register("password")}
                    placeholder="••••••••"
                    className={`form-input ${errors.password ? "is-invalid" : ""}`}
                  />
                  {errors.password && <p className="error-message">{errors.password.message}</p>}
                </FormGroup>
                <FormGroup className="mb-4">
                  <Label className="form-label">Confirm Password</Label>
                  <input
                    type="password"
                    {...register("confirmPassword")}
                    placeholder="••••••••"
                    className={`form-input ${errors.confirmPassword ? "is-invalid" : ""}`}
                  />
                  {errors.confirmPassword && <p className="error-message">{errors.confirmPassword.message}</p>}
                </FormGroup>
                <Button className="btn-orange btn-block py-2 font-weight-bold shadow-sm" type="submit" disabled={isLoading}>
                  {isLoading ? "Creating Account..." : "Sign Up"}
                </Button>
              </Form>
              <div className="text-center mt-4">
                <small className="text-muted">
                  Already have an account? <Link to="/login" className="text-orange font-weight-bold" style={{ color: "#ff8c00" }}>Log In</Link>
                </small>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;
