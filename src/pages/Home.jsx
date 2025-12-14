import styled from "styled-components";

const Hero = styled.section`
  text-align: center;
  padding: 3rem 1rem;
`;

const Title = styled.h1`
  margin: 0 0 1rem;
  font-size: 2.8rem;
  font-weight: 500;
  color: #f0f6fc;
`;

const SubTitle = styled.p`
  margin: 0 0 2.5rem;
  font-size: 1.2rem;
  color: #8b949e;
  max-width: 680px;
  margin-left: auto;
  margin-right: auto;
`;

const Img = styled.img`
  width: 100%;
  max-width: 800px;
  height: auto;
  border-radius: 8px;
  border: 1px solid #30363d;
  margin: 0 auto;
`;

const Caption = styled.figcaption`
  margin-top: 0.75rem;
  font-size: 0.9rem;
  color: #8b949e;
`;

export default function Home() {
  return (
    <Hero>
      <Title>My Educational IT Tour</Title>
      <SubTitle>
        A journey through the Philippines most innovative tech hubs and
        research labs.
      </SubTitle>

      <figure>
        <Img
          src="/images/nagtalikod.jpg"
          alt="Snapshot from the November 2025 tour"
        />
        <Caption>November 2025</Caption>
      </figure>
    </Hero>
  );
}
