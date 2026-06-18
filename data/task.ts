export interface Task {
  id: string;
  title: string;
  date: string;
  category: string;
  description: string;

  completed: boolean;
  favorite: boolean;

  priority: "Baixa" | "Média" | "Alta";
}

export const tasks: Task[] = [
  {
    id: "1",
    title: "Prova de PPDM",
    date: "15/06/2026",
    category: "Prova",
    description: "Estudar React Native.",

    completed: false,
    favorite: false,

    priority: "Alta",
  },

  {
    id: "2",
    title: "Entrega de BCD",
    date: "18/06/2026",
    category: "Trabalho",
    description: "Finalizar documentação do projeto.",

    completed: false,
    favorite: false,

    priority: "Média",
  },

  {
    id: "3",
    title: "Atividade de Matemática",
    date: "20/06/2026",
    category: "Atividade",
    description: "Resolver exercícios da apostila.",

    completed: false,
    favorite: false,

    priority: "Baixa",
  },
];