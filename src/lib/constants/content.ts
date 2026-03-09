import type { FAQItem, Module, Testimonial, Instructor } from '@/lib/types';

export const HERO = {
  headline: 'Domine a Arte da Fotografia',
  subtitle: 'Aprenda técnicas profissionais de composição, iluminação e edição com quem vive de fotografia há mais de 15 anos.',
  cta: 'Quero Participar',
};

export const PROBLEMS = [
  { title: 'Fotos escuras demais', description: 'Você não consegue controlar a iluminação e suas fotos ficam sempre subexpostas ou estouradas.' },
  { title: 'Composição sem impacto', description: 'Suas fotos parecem sem vida, sem aquele "algo a mais" que prende o olhar.' },
  { title: 'Edição confusa', description: 'Você se perde entre filtros e ajustes sem saber o que realmente faz diferença.' },
  { title: 'Equipamento subutilizado', description: 'Comprou uma câmera boa mas só usa no modo automático.' },
];

export const SOLUTIONS = [
  { title: 'Domine a iluminação', description: 'Aprenda a usar luz natural e artificial para criar fotos com profundidade e emoção.' },
  { title: 'Composições que impressionam', description: 'Técnicas de enquadramento que transformam cenas comuns em imagens memoráveis.' },
  { title: 'Edição profissional simples', description: 'Workflow de edição direto ao ponto, sem perder horas em ajustes desnecessários.' },
  { title: 'Extraia o máximo do equipamento', description: 'Aprenda a usar todos os recursos da sua câmera, do modo manual ao pós-processamento.' },
];

export const MODULES: Module[] = [
  { number: 1, title: 'Fundamentos da Luz', description: 'Entenda como a luz funciona e aprenda a controlá-la em qualquer situação.' },
  { number: 2, title: 'Composição e Enquadramento', description: 'Regra dos terços, linhas guia, simetria e técnicas avançadas de composição.' },
  { number: 3, title: 'Edição Profissional', description: 'Lightroom e Photoshop na prática: do RAW à foto final em minutos.' },
  { number: 4, title: 'Construindo seu Portfólio', description: 'Como selecionar, organizar e apresentar seu trabalho de forma profissional.' },
];

export const INSTRUCTOR: Instructor = {
  name: 'Carlos Mendes',
  bio: 'Fotógrafo profissional há mais de 15 anos, com trabalhos publicados em revistas nacionais e internacionais. Já formou mais de 2.000 alunos em cursos presenciais e online.',
  credentials: [
    '15+ anos de experiência profissional',
    'Publicações em National Geographic Brasil',
    'Prêmio ABRAF de Fotografia 2022',
    '2.000+ alunos formados',
  ],
  photo: '/images/instructor.jpg',
};

export const TESTIMONIALS: Testimonial[] = [
  { name: 'Ana Silva', text: 'O curso mudou completamente minha forma de fotografar. Hoje consigo resultados que nunca imaginei.', rating: 5, photo: '/images/testimonials/ana.jpg' },
  { name: 'Pedro Santos', text: 'Conteúdo direto ao ponto, sem enrolação. Em 2 meses já estava atendendo clientes.', rating: 5, photo: '/images/testimonials/pedro.jpg' },
  { name: 'Marina Costa', text: 'A melhor decisão que tomei para minha carreira. O módulo de edição vale o curso inteiro.', rating: 5, photo: '/images/testimonials/marina.jpg' },
];

export const FAQ_ITEMS: FAQItem[] = [
  { question: 'Preciso de câmera profissional?', answer: 'Não! Você pode começar com qualquer câmera, inclusive a do celular. O curso ensina conceitos que se aplicam a qualquer equipamento.' },
  { question: 'Quanto tempo dura o curso?', answer: 'O curso tem 4 módulos com aproximadamente 40 horas de conteúdo. Você pode assistir no seu próprio ritmo, com acesso vitalício.' },
  { question: 'Tem certificado?', answer: 'Sim! Ao completar todos os módulos e o projeto final, você recebe um certificado digital de conclusão.' },
  { question: 'Posso assistir no celular?', answer: 'Sim, a plataforma é totalmente responsiva. Você pode assistir no computador, tablet ou celular.' },
  { question: 'Tem suporte para dúvidas?', answer: 'Sim! Você terá acesso a uma comunidade exclusiva de alunos e poderá tirar dúvidas diretamente com o instrutor.' },
];
