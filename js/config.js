// Conteúdo público do site. Contatos vazios ficam ocultos.
const CONFIG = {
 hero: {
  titulo: "Novas ideias.\nSoluções reais.",
  texto: "Criamos sites, bots de vendas e servidores no Discord para você apresentar sua marca, vender e cuidar da sua comunidade.",
  botao: "Iniciar um projeto"
 },
 sobre: {
  titulo: "Conheça a\nNew Solutions.",
  texto: "Somos uma empresa de software que desenvolve projetos para lojas, profissionais e comunidades. A primeira conversa começa com uma pergunta simples. O que você quer que seu cliente consiga fazer?",
  passos: [
   ["Conversa inicial","Você conta o que precisa, para quem e quando. Se tiver uma referência, pode enviar."],
   ["Proposta","Definimos as funções, as etapas, os custos e o prazo antes de começar."],
   ["Criação e revisão","Você acompanha o desenvolvimento e testa os principais recursos com a gente."],
   ["Entrega","Combinamos a publicação, os acessos e como ficam as atualizações depois da entrega."]
  ]
 },
 // Serviço, resumo, recursos e explicação
 servicos: [
  ["Sites e landing pages","Apresente sua marca e receba pedidos de orçamento.",["Design responsivo","Catálogo","Contato direto"],"Mostre seus produtos e serviços em uma página adaptada ao celular e ao computador. O visitante pode conhecer sua oferta e chamar você pelo canal escolhido."],
  ["Bots de vendas para Discord","Automatize o caminho entre a compra e a entrega.",["Pedidos","Pagamentos","Entrega automática"],"O cliente escolhe um produto no servidor. Dependendo da integração, o bot confirma o pagamento, entrega o item digital ou libera um cargo e registra a venda."],
  ["Bots personalizados","Crie comandos e rotinas para sua comunidade.",["Tickets","Moderação","Relatórios"],"Organize filas de atendimento, envie avisos e defina quais ações cada equipe pode executar. Você escolhe as regras e as integrações que precisa."],
  ["Portfólios e páginas de links","Reúna seus trabalhos, redes sociais e contatos.",["Galeria","Links","Identidade visual"],"Compartilhe um único endereço na sua bio. Quem acessar pode ver uma seleção de projetos, conhecer seu trabalho e entrar em contato."],
  ["Servidores Discord","Organize seu espaço para receber novos membros.",["Canais","Cargos e permissões","Boas-vindas"],"Planejamos a estrutura do servidor para sua loja ou comunidade. Cada grupo tem acesso às áreas certas, da recepção ao suporte privado."],
  ["Sistemas e aplicativos","Organize o trabalho da sua equipe em uma ferramenta própria.",["Painéis","Cadastros","Automação"],"Mapeamos as tarefas do dia a dia e desenhamos telas para acompanhar pedidos, organizar dados e reduzir o trabalho manual."],
  ["Identidade e interfaces","Defina como a marca aparece em cada tela.",["Identidade visual","Layouts","Componentes"],"Criamos uma linguagem visual com cores, tipografia e elementos que podem ser usados no site, nos painéis e nas redes."]
 ],
 projetos: [
  ["Órbita","Web","assets/p1.svg","Site institucional","Uma página para apresentar serviços, mostrar projetos e levar visitantes até o pedido de orçamento.",0],
  ["Prisma","Sistema","assets/p2.svg","Painel de gestão","Uma visão de pedidos por status, com histórico de atendimento e acompanhamento das tarefas da equipe.",5],
  ["Vértice","Marca","assets/p3.svg","Identidade visual","Um estudo de símbolo, tipografia e aplicações para manter a identidade em páginas e materiais digitais.",6]
 ],
 faq: [
  ["Como peço um orçamento?","Escolha um serviço no fim desta página, copie a mensagem e envie pelo Discord ou Instagram. Se já tiver referências e uma data em mente, inclua na mensagem."],
  ["Quanto custa e qual é o prazo?","O valor e o prazo dependem das páginas, funções e integrações. Você recebe uma proposta antes de decidir."],
  ["O bot pode vender enquanto estou offline?","Sim, se ele estiver hospedado e com as integrações necessárias ativas. A hospedagem do bot é separada da hospedagem de um site estático."],
  ["Já tenho um servidor. É possível melhorá-lo?","Sim. Conte como ele funciona hoje e quais canais, permissões ou rotinas precisam mudar para avaliarmos o projeto."],
  ["Vocês fazem ajustes depois da entrega?","Sim. As condições de suporte, manutenção e novas funções são definidas na proposta."]
 ],
 contato: { whatsapp:"", discord:"https://discord.gg/newsolutions", instagram:"https://instagram.com/newsolutions.ofc", email:"" }
};
