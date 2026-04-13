const projetos = [
    {
        titulo: "Sistema de Gestão Escolar",
        descricao: "Desenvolvimento de sistema para registro diário online, lançamento de notas e controle de frequência. Focado em otimizar a rotina escolar e transparência na gestão.",
        tecnologias: ["HTML", "CSS", "JS", "Gestão Educacional"],
        link: "https://edu-flow-f3f5d793.base44.app",
        nomeBotao: "Acessar Sistema"
    },
    {
        titulo: "Inovação Pedagógica",
        descricao: "Integração de ferramentas tecnológicas no processo de ensino-aprendizagem de Matemática na rede pública municipal.",
        tecnologias: ["Tecnologia Educacional", "Matemática", "Inovação"],
        link: "https://github.com/eudesfrancklin-blip",
        nomeBotao: "Ver no GitHub"
    },
    {
        titulo: "Análise de Dados Educacionais",
        descricao: "Supervisão de estatísticas para a Secretaria Municipal de Educação, utilizando tecnologia para análise de indicadores educacionais.",
        tecnologias: ["Estatística", "Educação", "Dados"],
        link: "#",
        nomeBotao: "Em Construção",
        emConstrucao: true
    }
];

function renderizarProjetos() {
    const container = document.getElementById('projects-container');
    if (!container) return;

    projetos.forEach(projeto => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.innerHTML = `
            <h3>${projeto.titulo}</h3>
            <p>${projeto.descricao}</p>
            <div class="tech-tags" style="margin-bottom: 1.5rem; display: flex; flex-wrap: wrap; gap: 8px;">
                ${projeto.tecnologias.map(tech => `<span style="font-size: 0.75rem; background: #222; border: 1px solid #444; padding: 4px 10px; border-radius: 4px; color: #aaa;">${tech}</span>`).join('')}
            </div>
            <a href="${projeto.link}" target="_blank" class="btn-tech btn-projeto" style="font-size: 12px; padding: 10px 20px;">
                ${projeto.nomeBotao}
                <span></span><span></span><span></span><span></span>
            </a>
        `;
        container.appendChild(projectCard);
        
        if (projeto.emConstrucao) {
            const botao = projectCard.querySelector('.btn-projeto');
            botao.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Projeto em construção! Em breve, estará disponível.');
            });
        }
    });
}

document.addEventListener('DOMContentLoaded', renderizarProjetos);
