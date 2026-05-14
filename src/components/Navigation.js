import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout, reset } from "../features/auth/authSlice";
import toast from "react-hot-toast";
import {
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  Container,
  Button,
} from "reactstrap";
import { Bell, User, LogOut } from "lucide-react";

const Navigation = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const onLogout = () => {
    dispatch(logout());
    dispatch(reset());
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <Navbar className="navbar-orange mb-4 px-3" light expand="md">
      <Container fluid className="d-flex justify-content-between align-items-center">
        {/* Brand - Left */}
        <NavbarBrand tag={Link} to="/" className="d-flex align-items-center m-0">
          <Bell className="mr-2" size={24} color="#ff8c00" />
          <span className="font-weight-bold" style={{ color: "#ff8c00" }}>RemindMe</span>
        </NavbarBrand>

        {/* Center Links - Only for Auth Users */}
        {user && (
          <Nav className="mx-auto d-none d-md-flex" navbar>
            <NavItem className="mx-2">
              <NavLink tag={Link} to="/dashboard" className="font-weight-bold">
                Dashboard
              </NavLink>
            </NavItem>
            <NavItem className="mx-2">
              <NavLink tag={Link} to="/profile" className="font-weight-bold">
                Profile
              </NavLink>
            </NavItem>
          </Nav>
        )}

        {/* Right Actions */}
        <Nav className={user ? "" : "ml-auto"} navbar>
          <NavItem className="mx-2">
            <NavLink tag={Link} to="/about" className="font-weight-bold">
              About
            </NavLink>
          </NavItem>
          {user ? (
            <NavItem className="d-flex align-items-center">
              <Button
                className="btn-orange btn-sm px-3"
                onClick={onLogout}
                title="Logout"
              >
                <LogOut size={20} />
                Logout
              </Button>
            </NavItem>
          ) : (
            <div className="d-flex align-items-center">
              <NavItem>
                <NavLink tag={Link} to="/login" className="mr-3">
                  Login
                </NavLink>
              </NavItem>
              <NavItem>
                <Button tag={Link} to="/register" className="btn-orange btn-sm px-3">
                  Sign Up
                </Button>
              </NavItem>
            </div>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
};

export default Navigation;
