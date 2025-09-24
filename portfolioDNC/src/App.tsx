import React, { useState, useEffect } from "react";
import Project1 from "@assets/project1.png";
import Project2 from "@assets/project2.png";
import Project3 from "@assets/project3.png";
import "./App.css";
import { Divider } from "@mui/material";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";

const Header: React.FC = () => {
  return (
    <header className="header">
      <nav className="nav">
        <a href="#projects" className="nav-link">Projetos</a>
        <a href="#blog" className="nav-link">Blog</a>
        <a href="#contact" className="nav-link">Contato</a>
      </nav>
    </header>
  );
};

const IntroSection: React.FC = () => {
  const [downloadCount, setDownloadCount] = useState(0);

  const handleDownloadClick = () => {
    setDownloadCount((count) => count + 1);
  };

  useEffect(() => {
    if (downloadCount > 0) {
      console.log(`Resumo baixado ${downloadCount} vez(es)`);
    }
  }, [downloadCount]);

  return (
    <section className="intro-section">
      <div className="intro-content">
        <h1>Olá, eu sou Leonardo Panigassi Imenes</h1>
        <h2>Desenvolvedor Front-end com React</h2>
        <p className="intro-text">
          Sou formado em Ciências da Computação pela Faculdade de Jaguariúna e técnico em Análise e Desenvolvimento de Sistemas pelo SENAI. Trabalho com ReactJS, TypeScript, MUI, React Hook Form e Tanstack Query, focado na construção de interfaces modernas e funcionais. Valorizo código limpo, componentização inteligente e testes automatizados.
        </p>
        <button className="download-button" onClick={handleDownloadClick}>
          Download resumo
        </button>
        {downloadCount > 0 && (
          <p>Você já baixou o resumo {downloadCount} vez(es).</p>
        )}
      </div>
    </section>
  );
};

const BlogSection: React.FC = () => {
  return (
    <section id="blog" className="blog-section">
      <div className="section-header">
        <h3>Blog</h3>
      </div>

      <div className="blog-posts">
        <article className="blog-post">
          <h4>Como Estruturei um Formulário Complexo com React Hook Form</h4>
          <div className="post-meta">
            <span>21 Jul 2025</span>
            <span>React, Formulários</span>
          </div>
          <p>
            Neste artigo compartilho como utilizei React Hook Form e Tanstack Query para lidar com formulários grandes e complexos, integrando regras de validação com Yup, tratamento de erros, e performance com lazy loading e memoização de componentes.
          </p>
        </article>

        <article className="blog-post">
          <h4>Melhorando a UX com MUI e Testes Automatizados</h4>
          <div className="post-meta">
            <span>10 Jun 2025</span>
            <span>UX, Testes</span>
          </div>
          <p>
            Mostro como componentes do MUI podem ser aproveitados para melhorar a experiência do usuário e como garantir que tudo continue funcionando após mudanças com testes e2e usando Cypress e Vitest.
          </p>
        </article>
      </div>
    </section>
  );
};

const ProjectsSection: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: "Ludo ",
      description:
        "Ludo é um jogo de tabuleiro clássico para 2 a 4 jogadores, onde o objetivo é levar todas as suas peças do início ao fim antes dos adversários. Desenvolvido com React, TypeScript e Vite, o projeto utiliza React Context para gerenciar o estado do jogo, incluindo turnos, posições das peças e regras de movimentação. A interface é responsiva e interativa, proporcionando uma experiência de jogo envolvente.",
      imageUrl: Project1,
    },
    {
      id: 2,
      title: "Projeto ONG-Digital",
      description:
        "Desenvolvi uma aplicação web para uma ONG que conecta voluntários a oportunidades de trabalho social. Utilizando React, TypeScript e Vite, implementei funcionalidades como cadastro de voluntários, listagem de oportunidades e sistema de busca. A aplicação é responsiva e acessível, garantindo uma experiência positiva para todos os usuários.",
      imageUrl: Project2,
    },
    {
      id: 3,
      title: "Robo Compilador",
      description:
        "Jogo onde o jogador programa um robô para navegar por um labirinto evitando obstáculos. Desenvolvido com JavasScript, o jogo apresenta uma interface intuitiva onde os jogadores podem usar comandos para controlar o robô. O projeto enfatiza lógica de programação e resolução de problemas, tornando-o educativo e divertido.",
      imageUrl: Project3,
    },
  ];

  return (
<section id="projects" className="projects-section">
  <div className="section-header">
    <h3>Projetos</h3>
  </div>

  <div className="projects-list">
    {projects.map(({ id, title, description, imageUrl }) => (
      <article key={id} className="project-item">
        <img src={imageUrl} alt={title} className="project-image" />
        <div className="project-text">
          <h4>{title}</h4>
          <p>{description}</p>
        </div>
      </article>
    ))}
  </div>
</section>

  );
};

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div
        className="social-links"
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          marginBottom: "10px",
        }}
      >
        <a href="https://github.com/leonardoimenes" target="_blank" rel="noopener noreferrer">
          <FaGithub size={24} color="#21243D" />
        </a>
        <a href="https://linkedin.com/in/leonardoimenes" target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={24} color="#21243D" />
        </a>
        <a href="https://x.com/leonardoimenes" target="_blank" rel="noopener noreferrer">
          <FaTwitter size={24} color="#21243D" />
        </a>
        <a href="https://instagram.com/leonardoimenes" target="_blank" rel="noopener noreferrer">
          <FaInstagram size={24} color="#21243D" />
        </a>
      </div>
      <p className="copyright">
        Copyright ©{new Date().getFullYear()} Leonardo Panigassi Imenes. Todos os direitos reservados.
      </p>
    </footer>
  );
};

function App() {
  return (
    <div className="portfolio">
      <Header />
      <IntroSection />
      <BlogSection />
      <ProjectsSection />
      <Footer />
    </div>
  );
}

export default App;
