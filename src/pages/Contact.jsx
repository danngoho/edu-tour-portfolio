import styled from "styled-components";

const Wrapper = styled.div`
  max-width: 520px;
  margin: 0 auto;
`;

const Title = styled.h2`
  color: #f0f6fc;
  font-weight: 500;
  margin-bottom: 1.5rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  input,
  textarea {
    background: #161b22;
    border: 1px solid #30363d;
    border-radius: 6px;
    padding: 0.8rem;
    color: #e6edf3;
    font-size: 1rem;
    transition: border-color 0.2s;

    &::placeholder {
      color: #6e7681;
    }

    &:focus {
      outline: none;
      border-color: #58a6ff;
    }
  }

  button {
    background: #238636;
    color: #f0f6fc;
    border: none;
    padding: 0.8rem;
    border-radius: 6px;
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: #2ea043;
    }
  }
`;

export default function Contact() {
  const handleSubmit = e => {
    e.preventDefault();
    alert("Thanks! Your message was received (demo only).");
  };

  return (
    <Wrapper>
      <Title>Contact Me</Title>
      <Form onSubmit={handleSubmit}>
        <input type="text" placeholder="Your name" required />
        <input type="email" placeholder="Your email" required />
        <textarea rows={4} placeholder="Your message" required />
        <button type="submit">Send</button>
      </Form>
    </Wrapper>
  );
}
