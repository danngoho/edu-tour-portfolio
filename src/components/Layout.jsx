import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #0d1117;
`;

const Main = styled.main`
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  padding: 2rem 1.5rem;
`;

export default function Layout() {
  return (
    <Container>
      <Navbar />
      <Main>
        <Outlet />
      </Main>
      <Footer />
    </Container>
  );
}
