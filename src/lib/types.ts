// Tipos para o aplicativo médico

export interface Medicamento {
  id: string;
  nome: string;
  principioAtivo: string;
  categoria: string;
}

export interface InteracaoMedicamentosa {
  medicamento1: string;
  medicamento2: string;
  nivelRisco: 'baixo' | 'moderado' | 'alto' | 'grave';
  descricao: string;
  recomendacao: string;
}

export interface DadosPaciente {
  peso: number;
  altura: number;
  idade: number;
  sexo: 'masculino' | 'feminino';
  condicoes?: string[];
}

export interface DosagemCalculada {
  medicamento: string;
  dosePadrao: number;
  doseCalculada: number;
  unidade: string;
  frequencia: string;
  observacoes: string[];
}
