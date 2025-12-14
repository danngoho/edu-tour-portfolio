import styled from "styled-components";

const Wrapper = styled.div`
  max-width: 720px;
  margin: 0 auto;
  line-height: 1.7;
`;

const Title = styled.h2`
  color: #f0f6fc;
  font-weight: 500;
  margin-bottom: 1.25rem;
`;

const Text = styled.p`
  color: #8b949e;
  margin: 0;
  font-size: 1.05rem;
`;

export default function About() {
  return (
    <Wrapper>
      <Title>About the Tour</Title>
      <Text>
        In <strong>November 2025</strong>, We conducted an academic and exploratory tour of five leading technology institutions across the Philippines. The purpose of this visit was to deepen my understanding of contemporary practices in entrepreneurship, data-driven research, artificial intelligence development, and robotics, as well as to examine how these disciplines are applied within academic and innovation-driven environments.

Throughout the tour, I engaged with faculty members, researchers, and students, gaining firsthand exposure to institutional approaches to innovation, research collaboration, and technology transfer. The visits provided valuable insights into how data analytics and AI are leveraged to address real-world challenges, how entrepreneurial ecosystems are nurtured within academic settings, and how robotics research contributes to industrial and societal advancement. These experiences allowed me to connect theoretical concepts from my academic background with practical implementations observed on-site.

This site documents the outcomes of the tour by presenting key observations, critical takeaways, and reflective analyses from each institution visited. It also includes photographs and contextual descriptions that capture the learning environments and technological infrastructures encountered during the journey. On a personal level, the tour significantly influenced my academic perspective, strengthened my interest in emerging technologies, and reinforced my aspiration to contribute meaningfully to technology-driven research and innovation in the future.
      </Text>
    </Wrapper>
  );
}
