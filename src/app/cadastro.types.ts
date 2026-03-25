export type CadastroForm = {
  nome: string;
  email: string;
  idade: number | null;
  senha: string;
  confirmarSenha: string;
  genero: string;
  cidade: string;
  termos: boolean;
};

export type ResumoCadastro = {
  nome: string;
  email: string;
  idade: number;
  genero: string;
  cidade: string;
  senhaMascarada: string;
  termos: boolean;
};
