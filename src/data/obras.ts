// Andamento das obras. Atualize "percentual" (0 a 100) e "atualizadoEm".
// percentual: null mostra só o prazo, sem barra de progresso.

// Percentuais copiados do site anterior em dezembro de 2026.
export const atualizadoEm = 'dezembro de 2026';

export type ItemObra = { nome: string; prazo: string; percentual: number | null };
export type EtapaObra = { etapa: string; itens: ItemObra[] };

export const obras: EtapaObra[] = [
  {
    etapa: 'Serviços preliminares',
    itens: [
      { nome: 'Abertura de ruas', prazo: 'mar/2024', percentual: 100 },
      { nome: 'Marcação dos lotes', prazo: 'mar/2024', percentual: 100 },
      { nome: 'Limpeza do terreno', prazo: 'mar/2024', percentual: 100 },
    ],
  },
  {
    etapa: 'Infraestrutura',
    itens: [
      { nome: 'Abastecimento de água tratada', prazo: 'dez/2026', percentual: 95 },
      { nome: 'Drenagem pluvial e galerias', prazo: 'jun/2027', percentual: 95 },
      { nome: 'Terraplanagem, pavimentação e meio-fio', prazo: 'jun/2027', percentual: 20 },
      { nome: 'Rede elétrica e iluminação pública', prazo: 'jun/2027', percentual: 20 },
    ],
  },
  {
    etapa: 'Obra civil',
    itens: [
      { nome: 'Portaria', prazo: 'jun/2027', percentual: 3 },
      { nome: 'Edificações de apoio administrativo', prazo: 'jun/2027', percentual: 0 },
      { nome: 'Fechamento perimetral', prazo: 'jun/2027', percentual: 35 },
      { nome: 'Espaço gourmet', prazo: 'jun/2027', percentual: 0 },
      { nome: 'Banheiros', prazo: 'jun/2027', percentual: 0 },
      { nome: 'Academia', prazo: 'dez/2027', percentual: 0 },
      { nome: 'Arquibancadas', prazo: 'dez/2027', percentual: 0 },
      { nome: 'BBQ, beer e wine lounges', prazo: 'dez/2027', percentual: 0 },
    ],
  },
  {
    etapa: 'Complementares',
    itens: [
      { nome: 'Lago', prazo: 'mar/2025', percentual: 100 },
      { nome: 'Irrigação', prazo: 'dez/2027', percentual: 20 },
      { nome: 'Paisagismo', prazo: 'dez/2027', percentual: 15 },
      { nome: 'Quadras esportivas e pump track', prazo: 'dez/2027', percentual: 0 },
      { nome: 'Playgrounds', prazo: 'dez/2027', percentual: 40 },
      { nome: 'Sinalização horizontal e vertical', prazo: 'dez/2027', percentual: 0 },
    ],
  },
  {
    etapa: 'Extramuros',
    itens: [
      { nome: 'Mall', prazo: 'dez/2027', percentual: 5 },
      { nome: 'Retorno na Av. Padre Pelágio', prazo: 'dez/2027', percentual: 0 },
      { nome: 'Ciclovia de acesso', prazo: 'dez/2027', percentual: 0 },
    ],
  },
];
