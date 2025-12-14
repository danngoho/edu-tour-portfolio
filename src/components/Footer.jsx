import styled from "styled-components";

const Wrapper = styled.footer`
  background: #161b22;
  color: #8b949e;
  text-align: center;
  padding: 1.5rem 1rem;
  border-top: 1px solid #30363d;
  font-size: 0.9rem;
`;

export default function Footer() {
  return (
    <Wrapper>
      © {new Date().getFullYear()} Educational IT Tour. All rights reserved.
    </Wrapper>
  );
}
