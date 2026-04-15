import React, { useState } from 'react';
import './index.css';
import fotoPerfil from './assets/foto_perfil.jpg';
import fotoLogo from './assets/logo.png';
import ProjectCard from './components/ProjectCard';
import FormularioContato from './components/FormularioContato';
import Rodape from './components/Rodape';


const meusProjetos = [
  {
    id: 1,
    titulo: "Projeto 01 - Aplicativo de vendas online",
    descricao: "Esse sistema tem como objetivo agilar o modelo de vendas online.",
    link: "#"
  },
  {
    id: 2,
    titulo: "Projeto 02 - Sistema de Logistíca",
    descricao: "Sistema criado para uma melhor agilidade nas entregas dos produtos da empresa.",
    link: "#"
  },
  {
    id: 3,
    titulo: "Projeto 03 - Sistema de Finanças",
    descricao: "Sistema para o controle financeiro da empresa.",
    link: "#"
  },
  {
    id: 4,
    titulo: "Projeto 04 - Sistema de Rh",
    descricao: "Sistema para melhoramento do rh na contratação de novos colaboradores.",
    link: "#"
  }
];

function App() {
  const [temaEscuro, setTemaEscuro] = useState(false);
  const alternarTema = () => setTemaEscuro(!temaEscuro);

  return (
    <div className={`${temaEscuro ? 'dark-theme' : ''}`} style={{ minHeight: '100vh' }}>
      <header>
        <div id="logo-nome">
          <img src={fotoLogo} alt="Logo de Magno" id="logo" />
          <h1>Magno Gomes</h1>
        </div>
        <nav>
          <ul>
            <li><a href="#sobre">Sobre Mim</a></li>
            <li><a href="#projetos">Meus Projetos</a></li>
            <li><a href="#contato">Contato</a></li>
            <li>
              <div id="btn-tema" onClick={alternarTema}>
                {temaEscuro ? 'Claro' : 'Escuro'}
              </div>
            </li>
          </ul>
        </nav>
      </header>

      <main>

        <section id="sobre">
          <h2>Sobre Mim</h2>
          <img src={fotoPerfil} alt="Foto de Magno" />
          <p>
            Sou Aluno do curso de Tecnologia em Sistemas para internet, ofertado pela Uespi-uapi, polo brasileira.
          </p>
          <p>
            <a href="https://github.com/magnoaraujo988" target="_blank" className="link-rede">Acesse meu Github</a>
            <a href="#" target="_blank" className="link-rede">Acesse meu Linkedin</a>
          </p>
        </section>

        <section id="projetos">
          <h2>Meus Projetos</h2>
          <div className="projetos-container">
            {meusProjetos.map((projeto) => (
              <ProjectCard
                key={projeto.id}
                titulo={projeto.titulo}
                descricao={projeto.descricao}
                link={projeto.link}
              />
            ))}
          </div>
        </section>

        <section id="contato">
          <h2>Envie uma mensagem</h2>
          <FormularioContato />
        </section>

        <footer>
          <Rodape />
        </footer>

      </main>

    </div>
  );
}

export default App;