import styled from "styled-components";

const Card = styled.article`
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s, border-color 0.2s;
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-2px);
    border-color: #58a6ff;
  }
`;

const Img = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const Content = styled.div`
  padding: 1.25rem;
  flex: 1;
  display: flex;
  flex-direction: column;

  h4 {
    margin: 0 0 0.5rem;
    color: #f0f6fc;
    font-size: 1.1rem;
  }

  p {
    margin: 0 0 1rem;
    color: #8b949e;
    line-height: 1.5;
    flex: 1;
  }

  a {
    color: #58a6ff;
    font-weight: 500;
    text-decoration: none;
    &:hover {
      text-decoration: underline;
    }
  }
`;

export default function LocationCard({ location }) {
  const { name, description, image, website } = location;
  return (
    <Card>
      <Img src={image} alt={name} loading="lazy" />
      <Content>
        <h4>{name}</h4>
        <p>{description}</p>
        <a href={website} target="_blank" rel="noopener noreferrer">
          Visit website →
        </a>
      </Content>
    </Card>
  );
}
