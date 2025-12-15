import styled from "styled-components";

const Wrapper = styled.div`
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
`;

const Title = styled.h2`
  color: #f0f6fc;
  font-weight: 500;
  margin-bottom: 2rem;
`;

const Img = styled.img`
  width: 100%;
  max-width: 800px;
  border-radius: 8px;
  border: 1px solid #30363d;
`;

export default function Certificate() {
  return (
    <Wrapper>
      <Title>My Certificate</Title>
      <Img
        src="/images/6ffb8823-a2c1-4904-b4f1-c7a10a079e0f.jpg"
        alt="Certificate"
      />
    </Wrapper>
  );
}
