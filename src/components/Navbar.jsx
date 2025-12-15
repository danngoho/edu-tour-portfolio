import { NavLink } from "react-router-dom";
import styled from "styled-components";

const Nav = styled.nav`
  background: #161b22;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #30363d;
`;

const Brand = styled.span`
  font-weight: 600;
  font-size: 1.25rem;
  color: #58a6ff;
  margin-right: 2rem;
`;

const StyledLink = styled(NavLink)`
  color: #8b949e;
  font-weight: 400;
  text-decoration: none;
  margin-right: 1.5rem;
  transition: color 0.2s;

  &.active {
    color: #f0f6fc;
    font-weight: 500;
  }

  &:hover {
    color: #f0f6fc;
  }
`;

export default function Navbar() {
  return (
    <Nav>
      <Brand>IT Tour Portfolio</Brand>

      {/* Navigation links */}
      <StyledLink to="/" end>
        Home
      </StyledLink>

      <StyledLink to="/about">About</StyledLink>

      <StyledLink to="/locations">Tour</StyledLink>

      {/* New Certificate page link */}
      <StyledLink to="/certificate">Certificate</StyledLink>

      <StyledLink to="/contact">Contact</StyledLink>
    </Nav>
  );
}