export const contato = {
  automacao: {
    nome: "Büchele Automação",
    telefone: "(48) 99168-4594",
    whatsapp: "5548991684594",
    endereco: "R. São Paulo, 75, Universitário, Tijucas-SC",
    instagram: "@bucheleautomacao",
    instagramUrl: "https://instagram.com/bucheleautomacao",
    // TODO: horário de funcionamento
  },
  materiaisTijucas: {
    nome: "Büchele Materiais Elétricos - Tijucas",
    // TODO: telefone
    endereco: "Tijucas-SC", // TODO: endereço completo
    // TODO: horário de funcionamento
  },
  materiaisCanelinha: {
    nome: "Büchele Materiais Elétricos - Canelinha",
    // TODO: telefone
    endereco: "Canelinha-SC", // TODO: endereço completo
    // TODO: horário de funcionamento
  },
};

export const whatsappLink = `https://wa.me/${contato.automacao.whatsapp}?text=${encodeURIComponent("Olá! Gostaria de solicitar um orçamento.")}`;
