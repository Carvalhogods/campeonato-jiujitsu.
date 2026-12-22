import React, { useState, useMemo, useEffect } from 'react';
import {
  Trophy,
  Shield,
  Users,
  Calendar,
  Award,
  CheckCircle,
  X,
  Plus,
  Trash2,
  Edit3,
  Printer,
  Shuffle,
  LogOut,
  User,
  FileText,
  Upload,
  Lock,
  ChevronRight,
  Star,
} from 'lucide-react';

// =========================
// CONSTANTES E DADOS INICIAIS
// =========================
const FAIXAS = ['Branca', 'Cinza', 'Amarela', 'Laranja', 'Verde', 'Azul', 'Roxa', 'Marrom', 'Preta'];

const DEFAULT_EQUIPES = [
  { id: 'eq-1', nome: 'Super Dog Team BJJ', mestre: 'Mestre Murdock' },
  { id: 'eq-2', nome: 'Alencar Top Team', mestre: 'Prof. Alencar' },
  { id: 'eq-3', nome: 'Fênix Top Team', mestre: 'Prof. Fênix' },
  { id: 'eq-4', nome: 'Associação Braga Cyborg Team', mestre: 'Prof. Braga' },
];

const DEFAULT_PESOS_GI_15 = [
  { id: 'g15-1', nome: 'Galo', max: 35 },
  { id: 'g15-2', nome: 'Pluma', max: 40 },
  { id: 'g15-3', nome: 'Pena', max: 46 },
  { id: 'g15-4', nome: 'Leve', max: 52 },
  { id: 'g15-5', nome: 'Médio', max: 58 },
  { id: 'g15-6', nome: 'Pesado', max: 999 },
];

const DEFAULT_PESOS_NOGI_15 = [
  { id: 'n15-1', nome: 'Galo', max: 33 },
  { id: 'n15-2', nome: 'Pluma', max: 38 },
  { id: 'n15-3', nome: 'Pena', max: 44 },
  { id: 'n15-4', nome: 'Leve', max: 50 },
  { id: 'n15-5', nome: 'Médio', max: 56 },
  { id: 'n15-6', nome: 'Pesado', max: 999 },
];

const DEFAULT_PESOS_GI_16 = [
  { id: 'g16-1', nome: 'Galo', max: 57.5 },
  { id: 'g16-2', nome: 'Pluma', max: 64 },
  { id: 'g16-3', nome: 'Pena', max: 70 },
  { id: 'g16-4', nome: 'Leve', max: 76 },
  { id: 'g16-5', nome: 'Médio', max: 82.3 },
  { id: 'g16-6', nome: 'Meio-Pesado', max: 88.3 },
  { id: 'g16-7', nome: 'Pesado', max: 94.3 },
  { id: 'g16-8', nome: 'Super-Pesado', max: 100.5 },
  { id: 'g16-9', nome: 'Pesadíssimo', max: 999 },
];

const DEFAULT_PESOS_NOGI_16 = [
  { id: 'n16-1', nome: 'Galo', max: 55.5 },
  { id: 'n16-2', nome: 'Pluma', max: 61.5 },
  { id: 'n16-3', nome: 'Pena', max: 67.5 },
  { id: 'n16-4', nome: 'Leve', max: 73.5 },
  { id: 'n16-5', nome: 'Médio', max: 79.5 },
  { id: 'n16-6', nome: 'Meio-Pesado', max: 85.5 },
  { id: 'n16-7', nome: 'Pesado', max: 91.5 },
  { id: 'n16-8', nome: 'Super-Pesado', max: 97.5 },
  { id: 'n16-9', nome: 'Pesadíssimo', max: 999 },
];

const DEFAULT_PESOS_FEM_GI_15 = [
  { id: 'fg15-1', nome: 'Galo', max: 32 },
  { id: 'fg15-2', nome: 'Pluma', max: 37 },
  { id: 'fg15-3', nome: 'Pena', max: 43 },
  { id: 'fg15-4', nome: 'Leve', max: 49 },
  { id: 'fg15-5', nome: 'Médio', max: 55 },
  { id: 'fg15-6', nome: 'Pesado', max: 999 },
];

const DEFAULT_PESOS_FEM_NOGI_15 = [
  { id: 'fn15-1', nome: 'Galo', max: 30 },
  { id: 'fn15-2', nome: 'Pluma', max: 35 },
  { id: 'fn15-3', nome: 'Pena', max: 41 },
  { id: 'fn15-4', nome: 'Leve', max: 47 },
  { id: 'fn15-5', nome: 'Médio', max: 53 },
  { id: 'fn15-6', nome: 'Pesado', max: 999 },
];

const DEFAULT_PESOS_FEM_GI_16 = [
  { id: 'fg16-1', nome: 'Galo', max: 48.5 },
  { id: 'fg16-2', nome: 'Pluma', max: 53.5 },
  { id: 'fg16-3', nome: 'Pena', max: 58.5 },
  { id: 'fg16-4', nome: 'Leve', max: 64 },
  { id: 'fg16-5', nome: 'Médio', max: 69 },
  { id: 'fg16-6', nome: 'Meio-Pesado', max: 74 },
  { id: 'fg16-7', nome: 'Pesado', max: 79.3 },
  { id: 'fg16-8', nome: 'Super-Pesado', max: 999 },
];

const DEFAULT_PESOS_FEM_NOGI_16 = [
  { id: 'fn16-1', nome: 'Galo', max: 46.5 },
  { id: 'fn16-2', nome: 'Pluma', max: 51.5 },
  { id: 'fn16-3', nome: 'Pena', max: 56.5 },
  { id: 'fn16-4', nome: 'Leve', max: 61.5 },
  { id: 'fn16-5', nome: 'Médio', max: 66.5 },
  { id: 'fn16-6', nome: 'Meio-Pesado', max: 71.5 },
  { id: 'fn16-7', nome: 'Pesado', max: 76.5 },
  { id: 'fn16-8', nome: 'Super-Pesado', max: 999 },
];

const DEFAULT_CAMPEONATOS = [
  {
    id: 'camp-1',
    titulo: 'I Copa Interna Super Dog Team BJJ',
    data: '2027-02-20',
    local: 'CT Super Dog Team BJJ - Mocajuba, PA',
    valor: 'R$ 50,00',
    status: 'Inscrições Abertas',
    banner: '',
    regulamento:
      'Categorias definidas por PESO, IDADE e SEXO (sem divisão por faixa). Sistema de eliminação direta (mata-mata), sem disputa de 3º lugar.',
    edital:
      '1. Pesagem oficial no dia do evento às 08:00h.\n2. Atletas sem luta na categoria podem ser campeões por W.O. ou remanejados conforme edital.\n3. Obrigatório apresentação de documento com foto.',
  },
];

const DEFAULT_ATLETAS = [
  {
    id: 'atl-1',
    nome: 'Carlos Eduardo Silva',
    usuario: 'carlos',
    senha: '123',
    dataNascimento: '2001-05-14',
    sexo: 'Masculino',
    faixa: 'Azul',
    equipe: 'Super Dog Team BJJ',
    telefone: '(91) 99999-0001',
    foto: '',
  },
  {
    id: 'atl-2',
    nome: 'Lucas Alencar',
    usuario: 'lucas',
    senha: '123',
    dataNascimento: '2002-08-20',
    sexo: 'Masculino',
    faixa: 'Roxa',
    equipe: 'Alencar Top Team',
    telefone: '(91) 99999-0002',
    foto: '',
  },
  {
    id: 'atl-3',
    nome: 'João Pedro Mendes',
    usuario: 'joao',
    senha: '123',
    dataNascimento: '2013-04-10',
    sexo: 'Masculino',
    faixa: 'Cinza',
    equipe: 'Fênix Top Team',
    telefone: '(91) 99999-0003',
    foto: '',
  },
];

const DEFAULT_INSCRICOES = [
  {
    id: 'ins-1',
    protocolo: 'SD-100001',
    atletaId: 'atl-1',
    campeonatoId: 'camp-1',
    campeonatoTitulo: 'I Copa Interna Super Dog Team BJJ',
    nome: 'Carlos Eduardo Silva',
    foto: '',
    idade: 25,
    sexo: 'Masculino',
    divisaoIdade: '16+ anos',
    faixa: 'Azul',
    equipe: 'Super Dog Team BJJ',
    peso: 'Leve',
    modalidade: 'Gi',
    categoriaPeso: 'Leve',
    absoluto: true,
    status: 'Confirmado',
  },
  {
    id: 'ins-2',
    protocolo: 'SD-100002',
    atletaId: 'atl-2',
    campeonatoId: 'camp-1',
    campeonatoTitulo: 'I Copa Interna Super Dog Team BJJ',
    nome: 'Lucas Alencar',
    foto: '',
    idade: 24,
    sexo: 'Masculino',
    divisaoIdade: '16+ anos',
    faixa: 'Roxa',
    equipe: 'Alencar Top Team',
    peso: 'Leve',
    modalidade: 'Gi',
    categoriaPeso: 'Leve',
    absoluto: false,
    status: 'Confirmado',
  },
  {
    id: 'ins-3',
    protocolo: 'SD-100003',
    atletaId: 'atl-3',
    campeonatoId: 'camp-1',
    campeonatoTitulo: 'I Copa Interna Super Dog Team BJJ',
    nome: 'João Pedro Mendes',
    foto: '',
    idade: 13,
    sexo: 'Masculino',
    divisaoIdade: 'Até 15 anos',
    faixa: 'Cinza',
    equipe: 'Fênix Top Team',
    peso: 'Pena',
    modalidade: 'Gi',
    categoriaPeso: 'Pena',
    absoluto: false,
    status: 'Confirmado',
  },
];

// =========================
// FUNÇÕES UTILITÁRIAS
// =========================
function calcularIdade(dataNasc) {
  if (!dataNasc) return 18;
  const hoje = new Date();
  const nasc = new Date(dataNasc);
  let idade = hoje.getFullYear() - nasc.getFullYear();
  const m = hoje.getMonth() - nasc.getMonth();
  if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) idade--;
  return idade;
}

function getDivisaoIdade(idade) {
  return idade <= 15 ? 'Até 15 anos' : '16+ anos';
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function gerarArvoreEliminacao(atletas) {
  let size = 1;
  while (size < atletas.length) size *= 2;
  const padded = [...atletas];
  while (padded.length < size) padded.push(null);

  const rodada0 = [];
  for (let i = 0; i < size; i += 2) {
    const a = padded[i];
    const b = padded[i + 1];
    let vencedorId = null;
    if (a && !b) vencedorId = a.id;
    if (!a && b) vencedorId = b.id;
    rodada0.push({ id: `r0-m${i / 2}`, atletaA: a, atletaB: b, vencedorId });
  }

  const rodadas = [rodada0];
  let qtdLutas = rodada0.length;
  let rIdx = 1;
  while (qtdLutas > 1) {
    qtdLutas = qtdLutas / 2;
    const novaRodada = [];
    for (let i = 0; i < qtdLutas; i++) {
      novaRodada.push({ id: `r${rIdx}-m${i}`, atletaA: null, atletaB: null, vencedorId: null });
    }
    rodadas.push(novaRodada);
    rIdx++;
  }

  // Propaga BYEs da rodada 0
  for (let r = 0; r < rodadas.length - 1; r++) {
    rodadas[r].forEach((match, idx) => {
      if (match.vencedorId) {
        const win = match.atletaA?.id === match.vencedorId ? match.atletaA : match.atletaB;
        const nextIdx = Math.floor(idx / 2);
        if (idx % 2 === 0) rodadas[r + 1][nextIdx].atletaA = win;
        else rodadas[r + 1][nextIdx].atletaB = win;
      }
    });
  }

  return rodadas;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('inicio');
  const [adminSubTab, setAdminSubTab] = useState('eventos');
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [adminPin, setAdminPin] = useState('2026');
  const [pinInput, setPinInput] = useState('');
  const [novoPin, setNovoPin] = useState('');
  const [atletaAtual, setAtletaAtual] = useState(null);
  const [toast, setToast] = useState(null);

  // Estados principais
  const [campeonatos, setCampeonatos] = useState(DEFAULT_CAMPEONATOS);
  const [equipes, setEquipes] = useState(DEFAULT_EQUIPES);
  const [atletas, setAtletas] = useState(DEFAULT_ATLETAS);
  const [inscricoes, setInscricoes] = useState(DEFAULT_INSCRICOES);
  const [chaves, setChaves] = useState([]);
  const [resultados, setResultados] = useState([]);

  // Tabelas de Peso
  const [pesosGi15, setPesosGi15] = useState(DEFAULT_PESOS_GI_15);
  const [pesosNogi15, setPesosNogi15] = useState(DEFAULT_PESOS_NOGI_15);
  const [pesosGi16, setPesosGi16] = useState(DEFAULT_PESOS_GI_16);
  const [pesosNogi16, setPesosNogi16] = useState(DEFAULT_PESOS_NOGI_16);
  const [pesosFemGi15, setPesosFemGi15] = useState(DEFAULT_PESOS_FEM_GI_15);
  const [pesosFemNogi15, setPesosFemNogi15] = useState(DEFAULT_PESOS_FEM_NOGI_15);
  const [pesosFemGi16, setPesosFemGi16] = useState(DEFAULT_PESOS_FEM_GI_16);
  const [pesosFemNogi16, setPesosFemNogi16] = useState(DEFAULT_PESOS_FEM_NOGI_16);

  // Filtros de tabela pública
  const [tabModalidade, setTabModalidade] = useState('Gi');
  const [tabSexo, setTabSexo] = useState('Masculino');
  const [tabDivisao, setTabDivisao] = useState('16+ anos');

  // Modais
  const [comprovante, setComprovante] = useState(null);
  const [editalModal, setEditalModal] = useState(null);
  const [editInscModal, setEditInscModal] = useState(null);
  const [editAtletaModal, setEditAtletaModal] = useState(null);
  const [confirmPinModal, setConfirmPinModal] = useState(null); // { title, description, onConfirm }
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [adminChaveView, setAdminChaveView] = useState('andamento'); // 'andamento' | 'finalizadas'
  const [publicChaveCampId, setPublicChaveCampId] = useState('camp-1');
  const [publicChaveView, setPublicChaveView] = useState('andamento'); // 'andamento' | 'finalizadas'
  const [publicEventosView, setPublicEventosView] = useState('ativos'); // 'ativos' | 'finalizados'
  const [adminEventosView, setAdminEventosView] = useState('ativos'); // 'ativos' | 'finalizados'
  const [showInscAnteriores, setShowInscAnteriores] = useState(false);

  // Logo do site e Redes Sociais (editáveis pelo Admin com senha)
  const [siteLogo, setSiteLogo] = useState('');
  const [instagramEquipes, setInstagramEquipes] = useState([
    { id: 'ig-1', nome: 'Super Dog Team BJJ', foto: '', link: '' },
    { id: 'ig-2', nome: 'Alencar Top Team', foto: '', link: '' },
    { id: 'ig-3', nome: 'Fênix Top Team', foto: '', link: '' },
  ]);
  const [whatsappContato, setWhatsappContato] = useState('');

  // Período do Ranking (Admin)
  const [rankConfig, setRankConfig] = useState({
    dataInicio: '2026-01-01',
    dataFim: '2026-12-31',
    finalizado: false,
  });
  const [novoRankAgendado, setNovoRankAgendado] = useState(null); // { dataInicio, dataFim }
  const [novoRankForm, setNovoRankForm] = useState({
    dataInicio: '',
    dataFim: '',
  });
  const [rankHistorico, setRankHistorico] = useState([]);

  // Estados auxiliares de formulários e abas
  const [authMode, setAuthMode] = useState('login');
  const [loginForm, setLoginForm] = useState({ usuario: '', senha: '' });
  const [cadAtletaForm, setCadAtletaForm] = useState({
    nome: '',
    usuario: '',
    senha: '',
    dataNascimento: '2005-01-01',
    sexo: 'Masculino',
    faixa: 'Branca',
    equipe: DEFAULT_EQUIPES[0].nome,
    telefone: '',
    foto: '',
  });
  const [inscForm, setInscForm] = useState({
    campeonatoId: 'camp-1',
    modalidade: 'Gi',
    categoriaPeso: 'Leve',
    absoluto: false,
  });
  const [campForm, setCampForm] = useState({
    id: null,
    titulo: '',
    data: '2027-04-10',
    local: 'CT Super Dog Team BJJ - Mocajuba, PA',
    valor: 'R$ 50,00',
    status: 'Inscrições Abertas',
    banner: '',
    regulamento: 'Regras internas.',
    edital: '',
  });
  const [chaveForm, setChaveForm] = useState({
    campeonatoId: 'camp-1',
    modalidade: 'Gi',
    sexo: 'Masculino',
    divisaoIdade: '16+ anos',
    categoriaPeso: 'Leve',
  });
  const [mergeForm, setMergeForm] = useState({
    campeonatoId: 'camp-1',
    modalidade: 'Gi',
    sexo: 'Masculino',
    divisaoIdade: '16+ anos',
    origem: '',
    destino: '',
  });
  const [adminPesoMod, setAdminPesoMod] = useState('Gi');
  const [adminPesoSexo, setAdminPesoSexo] = useState('Masculino');
  const [adminPesoDiv, setAdminPesoDiv] = useState('16+ anos');
  const [novoPesoItem, setNovoPesoItem] = useState({ nome: '', max: '' });
  const [novaEquipe, setNovaEquipe] = useState({ nome: '', mestre: '' });

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const getTabelaPeso = (modalidade, sexo, divisao) => {
    if (sexo === 'Feminino') {
      if (modalidade === 'Gi') return divisao === 'Até 15 anos' ? pesosFemGi15 : pesosFemGi16;
      return divisao === 'Até 15 anos' ? pesosFemNogi15 : pesosFemNogi16;
    }
    if (modalidade === 'Gi') return divisao === 'Até 15 anos' ? pesosGi15 : pesosGi16;
    return divisao === 'Até 15 anos' ? pesosNogi15 : pesosNogi16;
  };

  const setTabelaPeso = (modalidade, sexo, divisao, updater) => {
    if (sexo === 'Feminino') {
      if (modalidade === 'Gi') {
        return divisao === 'Até 15 anos' ? setPesosFemGi15(updater) : setPesosFemGi16(updater);
      }
      return divisao === 'Até 15 anos' ? setPesosFemNogi15(updater) : setPesosFemNogi16(updater);
    }
    if (modalidade === 'Gi') {
      return divisao === 'Até 15 anos' ? setPesosGi15(updater) : setPesosGi16(updater);
    }
    return divisao === 'Até 15 anos' ? setPesosNogi15(updater) : setPesosNogi16(updater);
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (pinInput === adminPin) {
      setAdminAuthed(true);
      setPinInput('');
      showToast('Acesso Administrador liberado!');
    } else {
      showToast('PIN incorreto!', 'error');
    }
  };

  const handleLoginAtleta = (e) => {
    e.preventDefault();
    const found = atletas.find(
      (a) =>
        a.usuario.toLowerCase() === loginForm.usuario.trim().toLowerCase() &&
        a.senha === loginForm.senha
    );
    if (!found) {
      showToast('Usuário ou senha inválidos.', 'error');
      return;
    }
    setAtletaAtual(found);
    setLoginForm({ usuario: '', senha: '' });
    showToast(`Bem-vindo(a), ${found.nome}!`);
  };

  const handleCadastroAtleta = (e) => {
    e.preventDefault();
    if (!cadAtletaForm.nome.trim() || !cadAtletaForm.usuario.trim() || !cadAtletaForm.senha) {
      showToast('Preencha nome, usuário e senha.', 'error');
      return;
    }
    const novo = { ...cadAtletaForm, id: `atl-${Date.now()}` };
    setAtletas((prev) => [...prev, novo]);
    setAtletaAtual(novo);
    showToast('Cadastro realizado com sucesso!');
  };

  const handleFotoAtleta = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCadAtletaForm((p) => ({ ...p, foto: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleFotoEditAtleta = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setEditAtletaModal((p) => ({ ...p, foto: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSalvarPerfilAtleta = (e) => {
    e.preventDefault();
    if (!editAtletaModal) return;
    setAtletas((prev) => prev.map((a) => (a.id === editAtletaModal.id ? { ...editAtletaModal } : a)));
    setAtletaAtual({ ...editAtletaModal });
    setEditAtletaModal(null);
    showToast('Perfil atualizado com sucesso!');
  };

  const handleInscrever = (e) => {
    e.preventDefault();
    if (!atletaAtual) return;
    const camp = campeonatos.find((c) => c.id === inscForm.campeonatoId);
    if (!camp) return;
    if (camp.status !== 'Inscrições Abertas') {
      showToast('As inscrições para este evento estão encerradas.', 'error');
      return;
    }
    const jaInscrito = inscricoes.some(
      (i) =>
        i.atletaId === atletaAtual.id &&
        i.campeonatoId === inscForm.campeonatoId &&
        i.modalidade === inscForm.modalidade
    );
    if (jaInscrito) {
      showToast(`Você já possui uma inscrição em ${inscForm.modalidade} neste evento.`, 'error');
      return;
    }
    const idade = calcularIdade(atletaAtual.dataNascimento);
    const divisaoIdade = getDivisaoIdade(idade);
    const novaInsc = {
      id: `ins-${Date.now()}`,
      protocolo: `SD-${Math.floor(100000 + Math.random() * 900000)}`,
      atletaId: atletaAtual.id,
      campeonatoId: camp.id,
      campeonatoTitulo: camp.titulo,
      nome: atletaAtual.nome,
      foto: atletaAtual.foto || '',
      idade,
      sexo: atletaAtual.sexo || 'Masculino',
      divisaoIdade,
      faixa: atletaAtual.faixa,
      equipe: atletaAtual.equipe,
      peso: inscForm.categoriaPeso,
      modalidade: inscForm.modalidade,
      categoriaPeso: inscForm.categoriaPeso,
      absoluto: inscForm.absoluto,
      status: 'Pendente',
    };
    setInscricoes((prev) => [novaInsc, ...prev]);
    setComprovante(novaInsc);
    showToast('Inscrição realizada! Comprovante gerado.');
  };

  // Verifica automaticamente se o novo rank agendado já entrou em vigor
  useEffect(() => {
    if (!novoRankAgendado?.dataInicio) return;
    const hoje = new Date().toISOString().slice(0, 10);
    if (hoje >= novoRankAgendado.dataInicio) {
      setRankHistorico((prev) => [
        { ...rankConfig, encerradoEm: hoje },
        ...prev,
      ]);
      setRankConfig({
        dataInicio: novoRankAgendado.dataInicio,
        dataFim: novoRankAgendado.dataFim,
        finalizado: false,
      });
      setResultados([]);
      setNovoRankAgendado(null);
      showToast('A nova temporada do Ranking entrou em vigor!');
    }
  }, [novoRankAgendado, rankConfig]);

  const handleAgendarNovoRank = (e) => {
    e.preventDefault();
    if (!novoRankForm.dataInicio || !novoRankForm.dataFim) {
      showToast('Informe a data de início e fim do novo ranking.', 'error');
      return;
    }
    if (novoRankForm.dataFim < novoRankForm.dataInicio) {
      showToast('A data de fim não pode ser anterior à data de início.', 'error');
      return;
    }
    const hoje = new Date().toISOString().slice(0, 10);
    if (novoRankForm.dataInicio <= hoje) {
      setRankHistorico((prev) => [
        { ...rankConfig, encerradoEm: hoje },
        ...prev,
      ]);
      setRankConfig({
        dataInicio: novoRankForm.dataInicio,
        dataFim: novoRankForm.dataFim,
        finalizado: false,
      });
      setResultados([]);
      setNovoRankAgendado(null);
      setNovoRankForm({ dataInicio: '', dataFim: '' });
      showToast('Novo Ranking iniciado e em vigor imediatamente!');
    } else {
      setNovoRankAgendado({
        dataInicio: novoRankForm.dataInicio,
        dataFim: novoRankForm.dataFim,
      });
      setNovoRankForm({ dataInicio: '', dataFim: '' });
      showToast(
        `Novo Ranking agendado para ${novoRankForm.dataInicio}. O ranking antigo permanecerá visível até lá.`
      );
    }
  };

  const handleAlterarPin = (e) => {
    e.preventDefault();
    if (!novoPin.trim() || novoPin.trim().length < 4) {
      showToast('A nova senha deve ter pelo menos 4 dígitos.', 'error');
      return;
    }
    setAdminPin(novoPin.trim());
    setNovoPin('');
    showToast('Senha do Administrador alterada com sucesso!');
  };

  const handleSalvarEdicaoInscricao = (e) => {
    e.preventDefault();
    if (!editInscModal) return;
    setInscricoes((prev) =>
      prev.map((ins) => (ins.id === editInscModal.id ? { ...editInscModal } : ins))
    );
    setEditInscModal(null);
    showToast('Inscrição atualizada com sucesso!');
  };

  const handleJuntarCategorias = () => {
    if (!mergeForm.origem || !mergeForm.destino || mergeForm.origem === mergeForm.destino) {
      showToast('Selecione duas categorias diferentes para juntar.', 'error');
      return;
    }
    let movidos = 0;
    setInscricoes((prev) =>
      prev.map((ins) => {
        if (
          ins.campeonatoId === mergeForm.campeonatoId &&
          ins.modalidade === mergeForm.modalidade &&
          (ins.sexo || 'Masculino') === mergeForm.sexo &&
          ins.divisaoIdade === mergeForm.divisaoIdade &&
          ins.categoriaPeso === mergeForm.origem
        ) {
          movidos++;
          return { ...ins, categoriaPeso: mergeForm.destino, peso: mergeForm.destino };
        }
        return ins;
      })
    );
    showToast(
      movidos > 0
        ? `${movidos} atleta(s) movido(s) de "${mergeForm.origem}" para "${mergeForm.destino}"!`
        : 'Nenhum atleta encontrado na categoria de origem.',
      movidos > 0 ? 'success' : 'error'
    );
  };

  const handleToggleChavePublica = (chaveId) => {
    setChaves((prev) =>
      prev.map((ch) =>
        ch.id === chaveId ? { ...ch, publica: ch.publica === false ? true : false } : ch
      )
    );
  };

  // Calcula 1º, 2º e 3º (3º lugar = oponente que perdeu para o campeão na semifinal)
  const calcularPodioPelaChave = (ch) => {
    const rodadas = ch.rodadas || [];
    if (rodadas.length === 0) return { primeiro: null, segundo: null, terceiro: null };
    const finalMatch = rodadas[rodadas.length - 1]?.[0];
    if (!finalMatch?.vencedorId) return { primeiro: null, segundo: null, terceiro: null };

    const primeiro =
      finalMatch.atletaA?.id === finalMatch.vencedorId ? finalMatch.atletaA : finalMatch.atletaB;
    const segundo =
      finalMatch.atletaA?.id === finalMatch.vencedorId ? finalMatch.atletaB : finalMatch.atletaA;

    let terceiro = null;
    if (rodadas.length >= 2 && primeiro) {
      const semis = rodadas[rodadas.length - 2] || [];
      const semiDoCampeao = semis.find(
        (sm) => sm.atletaA?.id === primeiro.id || sm.atletaB?.id === primeiro.id
      );
      if (semiDoCampeao) {
        terceiro =
          semiDoCampeao.atletaA?.id === primeiro.id
            ? semiDoCampeao.atletaB
            : semiDoCampeao.atletaA;
      }
    }

    return { primeiro: primeiro || null, segundo: segundo || null, terceiro: terceiro || null };
  };

  const abrirConfirmacaoPin = (title, description, onConfirm) => {
    setConfirmPinInput('');
    setConfirmPinModal({ title, description, onConfirm });
  };

  const executarConfirmacaoPin = (e) => {
    e.preventDefault();
    if (confirmPinInput !== adminPin) {
      showToast('Senha de administrador incorreta!', 'error');
      return;
    }
    const action = confirmPinModal?.onConfirm;
    setConfirmPinModal(null);
    setConfirmPinInput('');
    if (action) action();
  };

  const handleToggleStatusInscricoes = (campId, novoStatus) => {
    setCampeonatos((prev) =>
      prev.map((c) => (c.id === campId ? { ...c, status: novoStatus } : c))
    );
    showToast(`Status do evento atualizado para: ${novoStatus}`);
  };

  const handleFinalizarEventoComPin = (camp) => {
    abrirConfirmacaoPin(
      'Finalizar Evento',
      `Digite a senha de Admin para encerrar definitivamente o evento "${camp.titulo}".`,
      () => {
        setCampeonatos((prev) =>
          prev.map((c) => (c.id === camp.id ? { ...c, status: 'Evento Finalizado' } : c))
        );
        showToast(`Evento "${camp.titulo}" finalizado com sucesso!`);
      }
    );
  };

  const handleToggleCategoriaEspecial = (ins) => {
    const isEspecial = ins.categoriaPeso === 'ESPECIAL';
    const novaCat = isEspecial ? ins.pesoOriginal || ins.peso || 'Leve' : 'ESPECIAL';
    abrirConfirmacaoPin(
      isEspecial ? 'Retornar para Categoria de Peso' : 'Mover para Categoria ESPECIAL',
      isEspecial
        ? `Digite a senha de Admin para retirar ${ins.nome} (Faixa ${ins.faixa}) da categoria ESPECIAL e retornar para "${novaCat}".`
        : `Digite a senha de Admin para mover ${ins.nome} (Faixa ${ins.faixa}) para a categoria ESPECIAL (exclusiva Roxa, Marrom e Preta).`,
      () => {
        setInscricoes((prev) =>
          prev.map((x) =>
            x.id === ins.id
              ? {
                  ...x,
                  pesoOriginal: isEspecial ? x.pesoOriginal : x.categoriaPeso,
                  categoriaPeso: novaCat,
                }
              : x
          )
        );
        showToast(
          isEspecial
            ? `${ins.nome} retornou para a categoria ${novaCat}.`
            : `${ins.nome} movido para a categoria ESPECIAL!`
        );
      }
    );
  };

  const handleFinalizarCategoria = (ch) => {
    abrirConfirmacaoPin(
      'Finalizar Chave',
      `Digite a senha de Admin para finalizar "${ch.categoriaPeso} (${ch.modalidade})" e lançar os pontos no Ranking.`,
      () => {
        const { primeiro, segundo, terceiro } = calcularPodioPelaChave(ch);
        const resObj = {
          id: `res-${ch.id}`,
          chaveId: ch.id,
          campeonatoId: ch.campeonatoId,
          modalidade: ch.modalidade,
          sexo: ch.sexo,
          divisaoIdade: ch.divisaoIdade,
          categoriaPeso: ch.categoriaPeso,
          primeiro,
          segundo,
          terceiroA: terceiro,
          terceiroB: null,
        };
        setResultados((prev) => [resObj, ...prev.filter((r) => r.chaveId !== ch.id)]);
        setChaves((prev) =>
          prev.map((c) =>
            c.id === ch.id
              ? {
                  ...c,
                  finalizada: true,
                  resultado: {
                    primeiro: primeiro?.id || '',
                    segundo: segundo?.id || '',
                    terceiroA: terceiro?.id || '',
                    terceiroB: '',
                  },
                }
              : c
          )
        );
        showToast(`Categoria ${ch.categoriaPeso} finalizada e pontos lançados no Ranking!`);
      }
    );
  };

  const handleSalvarEvento = (e) => {
    e.preventDefault();
    if (!campForm.titulo.trim()) {
      showToast('Informe o título do evento.', 'error');
      return;
    }
    if (campForm.id) {
      setCampeonatos((prev) => prev.map((c) => (c.id === campForm.id ? { ...campForm } : c)));
      showToast('Evento atualizado!');
    } else {
      setCampeonatos((prev) => [{ ...campForm, id: `camp-${Date.now()}` }, ...prev]);
      showToast('Novo evento criado!');
    }
    setCampForm({
      id: null,
      titulo: '',
      data: '2027-04-10',
      local: 'CT Super Dog Team BJJ - Mocajuba, PA',
      valor: 'R$ 50,00',
      status: 'Inscrições Abertas',
      banner: '',
      regulamento: 'Regras internas.',
      edital: '',
    });
  };

  const handleBannerUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCampForm((p) => ({ ...p, banner: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSortearChave = () => {
    const elegiveis = inscricoes.filter(
      (i) =>
        i.campeonatoId === chaveForm.campeonatoId &&
        i.modalidade === chaveForm.modalidade &&
        (i.sexo || 'Masculino') === chaveForm.sexo &&
        i.divisaoIdade === chaveForm.divisaoIdade &&
        i.categoriaPeso === chaveForm.categoriaPeso &&
        i.status === 'Confirmado'
    );

    if (elegiveis.length < 1) {
      showToast(
        'É necessário ter pelo menos 1 atleta CONFIRMADO nesta categoria/sexo para sortear.',
        'error'
      );
      return;
    }

    const embaralhados = shuffleArray(elegiveis);
    const isSingle = elegiveis.length === 1;
    const rodadas = isSingle
      ? [[{ id: 'r0-m0', atletaA: embaralhados[0], atletaB: null, vencedorId: embaralhados[0].id }]]
      : gerarArvoreEliminacao(embaralhados);

    const novaChave = {
      id: `ch-${Date.now()}`,
      ...chaveForm,
      publica: true,
      finalizada: isSingle,
      atletasPool: embaralhados,
      rodadas,
      lutas: rodadas[0],
      resultado: {
        primeiro: isSingle ? embaralhados[0].id : '',
        segundo: '',
        terceiroA: '',
        terceiroB: '',
      },
    };

    setChaves((prev) => [novaChave, ...prev]);
    if (isSingle) {
      setResultados((prev) => [
        {
          id: `res-${novaChave.id}`,
          chaveId: novaChave.id,
          campeonatoId: novaChave.campeonatoId,
          modalidade: novaChave.modalidade,
          sexo: novaChave.sexo,
          divisaoIdade: novaChave.divisaoIdade,
          categoriaPeso: novaChave.categoriaPeso,
          primeiro: embaralhados[0],
          segundo: null,
          terceiroA: null,
          terceiroB: null,
        },
        ...prev,
      ]);
    }
    showToast(`Chave sorteada com ${elegiveis.length} atleta(s)!`);
  };

  const handleSorteioGeral = () => {
    const confirmados = inscricoes.filter(
      (i) => i.campeonatoId === chaveForm.campeonatoId && i.status === 'Confirmado'
    );
    if (confirmados.length === 0) {
      showToast('Nenhum atleta confirmado neste evento para o sorteio geral.', 'error');
      return;
    }

    const grupos = {};
    confirmados.forEach((ins) => {
      const sexo = ins.sexo || 'Masculino';
      const key = `${ins.campeonatoId}||${ins.modalidade}||${sexo}||${ins.divisaoIdade}||${ins.categoriaPeso}`;
      if (!grupos[key]) {
        grupos[key] = {
          campeonatoId: ins.campeonatoId,
          modalidade: ins.modalidade,
          sexo,
          divisaoIdade: ins.divisaoIdade,
          categoriaPeso: ins.categoriaPeso,
          atletas: [],
        };
      }
      grupos[key].atletas.push(ins);
    });

    const novasChaves = [];
    const novosResultados = [];

    Object.values(grupos).forEach((g, idx) => {
      const embaralhados = shuffleArray(g.atletas);
      const isSingle = embaralhados.length === 1;
      const rodadas = isSingle
        ? [[{ id: 'r0-m0', atletaA: embaralhados[0], atletaB: null, vencedorId: embaralhados[0].id }]]
        : gerarArvoreEliminacao(embaralhados);

      const chId = `ch-${Date.now()}-${idx}`;
      novasChaves.push({
        id: chId,
        campeonatoId: g.campeonatoId,
        modalidade: g.modalidade,
        sexo: g.sexo,
        divisaoIdade: g.divisaoIdade,
        categoriaPeso: g.categoriaPeso,
        publica: true,
        finalizada: isSingle,
        atletasPool: embaralhados,
        rodadas,
        lutas: rodadas[0],
        resultado: {
          primeiro: isSingle ? embaralhados[0].id : '',
          segundo: '',
          terceiroA: '',
          terceiroB: '',
        },
      });

      if (isSingle) {
        novosResultados.push({
          id: `res-${chId}`,
          chaveId: chId,
          campeonatoId: g.campeonatoId,
          modalidade: g.modalidade,
          sexo: g.sexo,
          divisaoIdade: g.divisaoIdade,
          categoriaPeso: g.categoriaPeso,
          primeiro: embaralhados[0],
          segundo: null,
          terceiroA: null,
          terceiroB: null,
        });
      }
    });

    novasChaves.sort((a, b) => {
      const ordA = a.divisaoIdade === 'Até 15 anos' ? 0 : 1;
      const ordB = b.divisaoIdade === 'Até 15 anos' ? 0 : 1;
      return ordA - ordB;
    });

    setChaves((prev) => [
      ...novasChaves,
      ...prev.filter((c) => c.campeonatoId !== chaveForm.campeonatoId),
    ]);
    if (novosResultados.length > 0) {
      setResultados((prev) => [
        ...novosResultados,
        ...prev.filter((r) => r.campeonatoId !== chaveForm.campeonatoId),
      ]);
    }
    showToast(`Sorteio Geral concluído! ${novasChaves.length} chave(s) gerada(s).`);
  };

  const handleMarcarVencedor = (chaveId, rIdx, mIdx, vencedor) => {
    setChaves((prev) =>
      prev.map((ch) => {
        if (ch.id !== chaveId) return ch;
        const rodadas = ch.rodadas.map((r) => r.map((m) => ({ ...m })));
        rodadas[rIdx][mIdx].vencedorId = vencedor.id;

        if (rIdx < rodadas.length - 1) {
          const nextIdx = Math.floor(mIdx / 2);
          if (mIdx % 2 === 0) rodadas[rIdx + 1][nextIdx].atletaA = vencedor;
          else rodadas[rIdx + 1][nextIdx].atletaB = vencedor;
        }

        // Calcula pódio se for a final
        const finalMatch = rodadas[rodadas.length - 1][0];
        let resultado = ch.resultado;
        if (finalMatch?.vencedorId) {
          const primeiro =
            finalMatch.atletaA?.id === finalMatch.vencedorId
              ? finalMatch.atletaA
              : finalMatch.atletaB;
          const segundo =
            finalMatch.atletaA?.id === finalMatch.vencedorId
              ? finalMatch.atletaB
              : finalMatch.atletaA;
          const semi = rodadas.length >= 2 ? rodadas[rodadas.length - 2] : [];
          const terceiros = semi
            .map((sm) => {
              if (!sm.vencedorId) return null;
              return sm.atletaA?.id === sm.vencedorId ? sm.atletaB : sm.atletaA;
            })
            .filter(Boolean);

          resultado = {
            primeiro: primeiro?.id || '',
            segundo: segundo?.id || '',
            terceiroA: terceiros[0]?.id || '',
            terceiroB: terceiros[1]?.id || '',
          };

          setResultados((resPrev) => {
            const sem = resPrev.filter((r) => r.chaveId !== chaveId);
            return [
              {
                id: `res-${chaveId}`,
                chaveId,
                campeonatoId: ch.campeonatoId,
                modalidade: ch.modalidade,
                sexo: ch.sexo,
                divisaoIdade: ch.divisaoIdade,
                categoriaPeso: ch.categoriaPeso,
                primeiro,
                segundo,
                terceiroA: terceiros[0] || null,
                terceiroB: terceiros[1] || null,
              },
              ...sem,
            ];
          });
        }

        return { ...ch, rodadas, resultado };
      })
    );
  };

  const chavesOrdenadas = useMemo(() => {
    return [...chaves].sort((a, b) => {
      const ordA = a.divisaoIdade === 'Até 15 anos' ? 0 : 1;
      const ordB = b.divisaoIdade === 'Até 15 anos' ? 0 : 1;
      return ordA - ordB;
    });
  }, [chaves]);

  // Ranking Geral e por Equipes (9 / 3 / 1)
  const rankingAtletas = useMemo(() => {
    const mapa = {};
    const addPts = (atl, pts) => {
      if (!atl) return;
      if (!mapa[atl.atletaId || atl.id]) {
        mapa[atl.atletaId || atl.id] = {
          id: atl.atletaId || atl.id,
          nome: atl.nome,
          equipe: atl.equipe,
          categoriaPeso: atl.categoriaPeso,
          divisaoIdade: atl.divisaoIdade,
          pontos: 0,
        };
      }
      mapa[atl.atletaId || atl.id].pontos += pts;
    };
    resultados.forEach((r) => {
      addPts(r.primeiro, 9);
      addPts(r.segundo, 3);
      addPts(r.terceiroA, 1);
      addPts(r.terceiroB, 1);
    });
    return Object.values(mapa).sort((a, b) => b.pontos - a.pontos);
  }, [resultados]);

  const rankingEquipes = useMemo(() => {
    const mapa = {};
    equipes.forEach((eq) => {
      mapa[eq.nome] = { nome: eq.nome, pontos: 0, ouros: 0, pratas: 0, bronzes: 0 };
    });
    const addPts = (atl, pts, tipo) => {
      if (!atl?.equipe) return;
      if (!mapa[atl.equipe]) {
        mapa[atl.equipe] = { nome: atl.equipe, pontos: 0, ouros: 0, pratas: 0, bronzes: 0 };
      }
      mapa[atl.equipe].pontos += pts;
      mapa[atl.equipe][tipo] += 1;
    };
    resultados.forEach((r) => {
      addPts(r.primeiro, 9, 'ouros');
      addPts(r.segundo, 3, 'pratas');
      addPts(r.terceiroA, 1, 'bronzes');
      addPts(r.terceiroB, 1, 'bronzes');
    });
    return Object.values(mapa).sort((a, b) => b.pontos - a.pontos);
  }, [resultados, equipes]);
  // Ranking por Categoria separado por Modalidade (Gi / No-Gi), Sexo, Idade e Peso
  const rankingPorCategoria = useMemo(() => {
    const grupos = {};
    const addPts = (res, atl, pts) => {
      if (!atl) return;
      const mod = res.modalidade || 'Gi';
      const sexo = res.sexo || atl.sexo || 'Masculino';
      const div = res.divisaoIdade || atl.divisaoIdade || '16+ anos';
      const peso = res.categoriaPeso || atl.categoriaPeso || 'Leve';
      const key = `${mod} • ${sexo} • ${div} • ${peso}`;
      if (!grupos[key]) {
        grupos[key] = { modalidade: mod, sexo, divisaoIdade: div, categoriaPeso: peso, atletas: {} };
      }
      const atlKey = atl.atletaId || atl.id;
      if (!grupos[key].atletas[atlKey]) {
        grupos[key].atletas[atlKey] = {
          id: atlKey,
          nome: atl.nome,
          equipe: atl.equipe,
          pontos: 0,
        };
      }
      grupos[key].atletas[atlKey].pontos += pts;
    };
    resultados.forEach((r) => {
      addPts(r, r.primeiro, 9);
      addPts(r, r.segundo, 3);
      addPts(r, r.terceiroA, 1);
      addPts(r, r.terceiroB, 1);
    });
    return Object.entries(grupos).map(([key, g]) => ({
      key,
      ...g,
      lista: Object.values(g.atletas).sort((a, b) => b.pontos - a.pontos),
    }));
  }, [resultados]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
      {/* TOAST */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-5 py-3 rounded-xl font-bold text-sm shadow-2xl border ${
            toast.type === 'error'
              ? 'bg-red-950 border-red-500 text-red-100'
              : 'bg-emerald-950 border-emerald-500 text-emerald-100'
          }`}
        >
          {toast.msg}
        </div>
      )}

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-zinc-950/95 backdrop-blur border-b border-zinc-800 print:hidden">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {siteLogo ? (
              <img
                src={siteLogo}
                alt="Logo do Site"
                className="w-10 h-10 rounded-xl object-cover shadow-lg border border-amber-500/40"
              />
            ) : (
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-red-600 flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-zinc-950" />
              </div>
            )}
            <div>
              <h1 className="font-black uppercase tracking-tight text-sm sm:text-base leading-none">
                Super Dog Team x Alencar Top Team - <span className="text-amber-400">Championship</span>
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-zinc-400 mt-0.5">
                Campeonatos Internos Mocajuba
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-1.5">
            {[
              { id: 'inicio', label: 'Início & Tabelas' },
              { id: 'chaves', label: 'Chaves & Pódio' },
              { id: 'ranking', label: 'Ranking' },
              { id: 'atleta', label: 'Área do Atleta' },
              { id: 'admin', label: 'Painel Admin' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-3 py-2 rounded-xl text-xs font-black uppercase transition ${
                  activeTab === t.id
                    ? 'bg-amber-500 text-zinc-950'
                    : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* CONTEÚDO */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-8">
        {/* ================= INÍCIO & TABELAS ================= */}
        {activeTab === 'inicio' && (
          <div className="space-y-8">
            {/* Hero */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-zinc-900 via-red-950/60 to-zinc-900 border border-zinc-800 p-6 md:p-10">
              <div className="max-w-2xl space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-[11px] font-black uppercase">
                  Temporada Oficial 2026 / 2027
                </span>
                <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight">
                  Copa Interna <span className="text-amber-400">Super Dog Team</span>
                </h2>
                <p className="text-zinc-300 text-sm md:text-base">
                  Inscrições separadas por GI e NO-GI, divisão por peso, idade e sexo (sem separar
                  por faixa), chaveamento mata-mata oficial e ranking por equipes.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => setActiveTab('atleta')}
                    className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-black uppercase text-xs"
                  >
                    Fazer Inscrição Agora
                  </button>
                  <button
                    onClick={() => setActiveTab('chaves')}
                    className="px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 font-black uppercase text-xs"
                  >
                    Ver Chaves & Resultados
                  </button>
                </div>
              </div>
            </section>

            {/* Eventos */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-black uppercase flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-amber-400" /> Eventos
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPublicEventosView('ativos')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase ${
                      publicEventosView === 'ativos'
                        ? 'bg-amber-500 text-zinc-950'
                        : 'bg-zinc-900 text-zinc-300'
                    }`}
                  >
                    Em Aberto / Ativos
                  </button>
                  <button
                    onClick={() => setPublicEventosView('finalizados')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase ${
                      publicEventosView === 'finalizados'
                        ? 'bg-red-600 text-white'
                        : 'bg-zinc-900 text-zinc-300'
                    }`}
                  >
                    Eventos Finalizados
                  </button>
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {campeonatos
                  .filter((c) =>
                    publicEventosView === 'finalizados'
                      ? c.status === 'Evento Finalizado'
                      : c.status !== 'Evento Finalizado'
                  )
                  .map((c) => (
                  <div
                    key={c.id}
                    className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col"
                  >
                    {c.banner ? (
                      <img src={c.banner} alt={c.titulo} className="w-full h-40 object-cover" />
                    ) : (
                      <div className="h-32 bg-gradient-to-br from-red-900/50 to-zinc-950 flex items-center justify-center">
                        <Trophy className="w-12 h-12 text-amber-400/80" />
                      </div>
                    )}
                    <div className="p-5 space-y-3 flex-1 flex flex-col">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-black uppercase text-base">{c.titulo}</h4>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase">
                          {c.status}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400">
                        📅 {c.data} • 📍 {c.local}
                      </p>
                      <p className="text-xs text-zinc-300 flex-1">{c.regulamento}</p>
                      <button
                        onClick={() => {
                          setInscForm((p) => ({ ...p, campeonatoId: c.id }));
                          setActiveTab('atleta');
                        }}
                        className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 font-black uppercase text-xs transition"
                      >
                        Inscrever-se ({c.valor})
                      </button>
                      {c.edital && (
                        <button
                          onClick={() => setEditalModal(c)}
                          className="w-full py-2 rounded-xl bg-zinc-950 border border-zinc-700 hover:border-amber-500 text-amber-400 font-black uppercase text-[11px] transition"
                        >
                          Ver Edital do Evento
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Tabelas de Peso GI / NO-GI */}
            <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-xl font-black uppercase">Tabelas Oficiais de Peso</h3>
                <div className="flex flex-wrap gap-2">
                  {['Gi', 'No-Gi'].map((m) => (
                    <button
                      key={m}
                      onClick={() => setTabModalidade(m)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase ${
                        tabModalidade === m
                          ? 'bg-amber-500 text-zinc-950'
                          : 'bg-zinc-800 text-zinc-300'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                  {['Masculino', 'Feminino'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setTabSexo(s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase ${
                        tabSexo === s ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-zinc-300'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                  {['Até 15 anos', '16+ anos'].map((d) => (
                    <button
                      key={d}
                      onClick={() => setTabDivisao(d)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase ${
                        tabDivisao === d ? 'bg-red-600 text-white' : 'bg-zinc-800 text-zinc-300'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {getTabelaPeso(tabModalidade, tabSexo, tabDivisao).map((p) => (
                  <div
                    key={p.id}
                    className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-center"
                  >
                    <p className="font-black uppercase text-amber-400 text-sm">{p.nome}</p>
                    <p className="text-xs text-zinc-300 mt-1">
                      {Number(p.max) >= 999 ? 'Livre / Acima' : `Até ${p.max} kg`}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Instagram das Equipes & WhatsApp */}
            <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-black uppercase">Redes Sociais das Equipes</h3>
                {whatsappContato && (
                  <a
                    href={`https://wa.me/${whatsappContato.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black uppercase transition"
                  >
                    WhatsApp Oficial
                  </a>
                )}
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {instagramEquipes.map((ig, idx) => (
                  <a
                    key={ig.id}
                    href={ig.link || '#'}
                    target={ig.link ? '_blank' : undefined}
                    rel={ig.link ? 'noreferrer' : undefined}
                    className="bg-zinc-950 border border-zinc-800 hover:border-amber-500/60 rounded-2xl p-4 flex items-center gap-3 transition"
                  >
                    {ig.foto ? (
                      <img
                        src={ig.foto}
                        alt={ig.nome || `Equipe ${idx + 1}`}
                        className="w-12 h-12 rounded-full object-cover border border-amber-500/40"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-amber-400 font-black text-xs">
                        IG
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-black text-sm truncate">
                        {ig.nome || `Equipe ${idx + 1}`}
                      </p>
                      <p className="text-[11px] text-zinc-400 truncate">
                        {ig.link ? 'Abrir Instagram' : 'Link não configurado'}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ================= CHAVES & PÓDIO ================= */}
        {activeTab === 'chaves' && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <h2 className="text-2xl font-black uppercase">Chaves & Pódio Oficial</h2>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={publicChaveCampId}
                  onChange={(e) => setPublicChaveCampId(e.target.value)}
                  className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs font-bold text-white"
                >
                  {campeonatos.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.titulo}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => setPublicChaveView('andamento')}
                  className={`px-3 py-2 rounded-xl text-xs font-black uppercase ${
                    publicChaveView === 'andamento'
                      ? 'bg-amber-500 text-zinc-950'
                      : 'bg-zinc-900 text-zinc-300'
                  }`}
                >
                  Em Andamento
                </button>
                <button
                  onClick={() => setPublicChaveView('finalizadas')}
                  className={`px-3 py-2 rounded-xl text-xs font-black uppercase ${
                    publicChaveView === 'finalizadas'
                      ? 'bg-emerald-500 text-zinc-950'
                      : 'bg-zinc-900 text-zinc-300'
                  }`}
                >
                  Chaves Finalizadas
                </button>
              </div>
            </div>

            {(() => {
              const lista = chavesOrdenadas.filter(
                (c) =>
                  c.publica !== false &&
                  c.campeonatoId === publicChaveCampId &&
                  (publicChaveView === 'finalizadas' ? c.finalizada : !c.finalizada)
              );
              if (lista.length === 0) {
                return (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-10 text-center text-zinc-400">
                    Nenhuma chave {publicChaveView === 'finalizadas' ? 'finalizada' : 'em andamento'} para este evento ainda.
                  </div>
                );
              }
              return lista.map((ch) => {
                const podio = ch.finalizada ? calcularPodioPelaChave(ch) : null;
                return (
                  <div
                    key={ch.id}
                    className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4"
                  >
                    <div className="flex flex-wrap justify-between items-center gap-2 border-b border-zinc-800 pb-3">
                      <div>
                        <span className="text-[10px] font-black uppercase text-amber-400">
                          {ch.modalidade} • {ch.sexo} • {ch.divisaoIdade}
                        </span>
                        <h3 className="text-lg font-black uppercase">{ch.categoriaPeso}</h3>
                      </div>
                      <button
                        onClick={() => window.print()}
                        className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-bold flex items-center gap-1.5 print:hidden"
                      >
                        <Printer className="w-3.5 h-3.5" /> Imprimir Chave
                      </button>
                    </div>

                    {podio && (podio.primeiro || podio.segundo || podio.terceiro) && (
                      <div className="grid sm:grid-cols-3 gap-3 bg-zinc-950 border border-amber-500/30 rounded-xl p-4">
                        <div className="text-center">
                          <span className="text-[10px] font-black uppercase text-amber-400">1º Lugar (9 pts)</span>
                          <p className="font-black text-sm mt-0.5">{podio.primeiro?.nome || '—'}</p>
                          <p className="text-[11px] text-zinc-400">{podio.primeiro?.equipe || ''}</p>
                        </div>
                        <div className="text-center">
                          <span className="text-[10px] font-black uppercase text-zinc-300">2º Lugar (3 pts)</span>
                          <p className="font-black text-sm mt-0.5">{podio.segundo?.nome || '—'}</p>
                          <p className="text-[11px] text-zinc-400">{podio.segundo?.equipe || ''}</p>
                        </div>
                        <div className="text-center">
                          <span className="text-[10px] font-black uppercase text-orange-400">3º Lugar (1 pt)</span>
                          <p className="font-black text-sm mt-0.5">{podio.terceiro?.nome || '—'}</p>
                          <p className="text-[11px] text-zinc-400">{podio.terceiro?.equipe || ''}</p>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-6 overflow-x-auto pb-2">
                      {ch.rodadas.map((rodada, rIdx) => (
                        <div key={rIdx} className="min-w-[220px] space-y-3">
                          <p className="text-[10px] font-black uppercase text-zinc-400">
                            {rIdx === ch.rodadas.length - 1 ? 'Final' : `Rodada ${rIdx + 1}`}
                          </p>
                          {rodada.map((m) => (
                            <div
                              key={m.id}
                              className="bg-zinc-950 border border-zinc-800 rounded-xl p-2 space-y-1.5 text-xs"
                            >
                              <div
                                className={`p-2 rounded-lg ${
                                  m.vencedorId === m.atletaA?.id && m.atletaA
                                    ? 'bg-emerald-600/20 border border-emerald-500 font-bold'
                                    : 'bg-zinc-900'
                                }`}
                              >
                                {m.atletaA ? m.atletaA.nome : 'A definir / BYE'}
                              </div>
                              <div
                                className={`p-2 rounded-lg ${
                                  m.vencedorId === m.atletaB?.id && m.atletaB
                                    ? 'bg-emerald-600/20 border border-emerald-500 font-bold'
                                    : 'bg-zinc-900'
                                }`}
                              >
                                {m.atletaB ? m.atletaB.nome : 'A definir / BYE'}
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        )}

        {/* ================= RANKING ================= */}
        {activeTab === 'ranking' && (
          <div className="space-y-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-zinc-300 space-y-1">
                <div>
                  <span className="font-black uppercase text-amber-400 mr-2">
                    Período da Temporada:
                  </span>
                  {rankConfig.dataInicio} até {rankConfig.dataFim}
                </div>
                {novoRankAgendado && (
                  <p className="text-[11px] text-blue-400 font-bold">
                    Próximo ranking agendado: {novoRankAgendado.dataInicio} até{' '}
                    {novoRankAgendado.dataFim} (o ranking atual permanece visível até entrar em vigor).
                  </p>
                )}
              </div>
              <span
                className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                  rankConfig.finalizado
                    ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                }`}
              >
                {rankConfig.finalizado ? 'Ranking Finalizado' : 'Ranking em Andamento'}
              </span>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-xl font-black uppercase flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-400" /> Ranking por Academia
                </h3>
                <div className="space-y-2">
                  {rankingEquipes.map((eq, idx) => (
                    <div
                      key={eq.nome}
                      className="flex items-center justify-between bg-zinc-950 border border-zinc-800 rounded-xl p-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-400 font-black text-xs flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <span className="font-bold text-sm">{eq.nome}</span>
                      </div>
                      <span className="font-black text-amber-400">{eq.pontos} pts</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-xl font-black uppercase flex items-center gap-2">
                  <Award className="w-5 h-5 text-blue-400" /> Ranking Geral de Atletas
                </h3>
                {rankingAtletas.length === 0 ? (
                  <p className="text-sm text-zinc-400">
                    Os pontos (9 / 3 / 1) aparecem aqui assim que as chaves forem finalizadas.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {rankingAtletas.map((a, idx) => (
                      <div
                        key={a.id}
                        className="flex items-center justify-between bg-zinc-950 border border-zinc-800 rounded-xl p-3"
                      >
                        <div>
                          <p className="font-bold text-sm">
                            {idx + 1}º {a.nome}
                          </p>
                          <p className="text-[11px] text-zinc-400">
                            {a.equipe} • {a.categoriaPeso}
                          </p>
                        </div>
                        <span className="font-black text-blue-400">{a.pontos} pts</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Ranking por Categoria */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-xl font-black uppercase flex items-center gap-2">
                <Star className="w-5 h-5 text-emerald-400" /> Ranking por Categoria
              </h3>
              {rankingPorCategoria.length === 0 ? (
                <p className="text-sm text-zinc-400">
                  O ranking separado por categoria aparece aqui assim que as chaves forem finalizadas.
                </p>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {rankingPorCategoria.map((cat) => (
                    <div
                      key={cat.key}
                      className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-2"
                    >
                      <div className="border-b border-zinc-800 pb-2">
                        <span className="inline-block px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 text-[10px] font-black uppercase mr-1.5">
                          {cat.modalidade}
                        </span>
                        <span className="inline-block px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[10px] font-black uppercase mr-1.5">
                          {cat.sexo}
                        </span>
                        <span className="text-[10px] font-black uppercase text-zinc-400">
                          {cat.divisaoIdade}
                        </span>
                        <h4 className="text-xs font-black uppercase text-emerald-400 mt-1">
                          Peso: {cat.categoriaPeso}
                        </h4>
                      </div>
                      {cat.lista.map((a, idx) => (
                        <div key={a.id} className="flex justify-between items-center text-xs">
                          <span className="text-zinc-200">
                            <strong>{idx + 1}º</strong> {a.nome}{' '}
                            <span className="text-zinc-500">({a.equipe})</span>
                          </span>
                          <span className="font-black text-emerald-400">{a.pontos} pts</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= ÁREA DO ATLETA ================= */}
        {activeTab === 'atleta' && (
          <div className="space-y-6">
            {!atletaAtual ? (
              <div className="max-w-lg mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-5">
                <div className="flex gap-2">
                  <button
                    onClick={() => setAuthMode('login')}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase ${
                      authMode === 'login' ? 'bg-amber-500 text-zinc-950' : 'bg-zinc-800'
                    }`}
                  >
                    Entrar
                  </button>
                  <button
                    onClick={() => setAuthMode('cadastro')}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase ${
                      authMode === 'cadastro' ? 'bg-amber-500 text-zinc-950' : 'bg-zinc-800'
                    }`}
                  >
                    Cadastrar Atleta
                  </button>
                </div>

                {authMode === 'login' ? (
                  <form onSubmit={handleLoginAtleta} className="space-y-3">
                    <input
                      placeholder="Usuário (demo: carlos)"
                      value={loginForm.usuario}
                      onChange={(e) => setLoginForm({ ...loginForm, usuario: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                    />
                    <input
                      type="password"
                      placeholder="Senha (demo: 123)"
                      value={loginForm.senha}
                      onChange={(e) => setLoginForm({ ...loginForm, senha: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs"
                    >
                      Acessar Área do Atleta
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleCadastroAtleta} className="space-y-3">
                    <input
                      placeholder="Nome completo"
                      value={cadAtletaForm.nome}
                      onChange={(e) => setCadAtletaForm({ ...cadAtletaForm, nome: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        placeholder="Usuário"
                        value={cadAtletaForm.usuario}
                        onChange={(e) =>
                          setCadAtletaForm({ ...cadAtletaForm, usuario: e.target.value })
                        }
                        className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                      />
                      <input
                        type="password"
                        placeholder="Senha"
                        value={cadAtletaForm.senha}
                        onChange={(e) =>
                          setCadAtletaForm({ ...cadAtletaForm, senha: e.target.value })
                        }
                        className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="date"
                        value={cadAtletaForm.dataNascimento}
                        onChange={(e) =>
                          setCadAtletaForm({ ...cadAtletaForm, dataNascimento: e.target.value })
                        }
                        className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                      />
                      <select
                        value={cadAtletaForm.sexo}
                        onChange={(e) => setCadAtletaForm({ ...cadAtletaForm, sexo: e.target.value })}
                        className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                      >
                        <option value="Masculino">Masculino</option>
                        <option value="Feminino">Feminino</option>
                      </select>
                    </div>
                    <select
                      value={cadAtletaForm.faixa}
                      onChange={(e) => setCadAtletaForm({ ...cadAtletaForm, faixa: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                    >
                      {FAIXAS.map((f) => (
                        <option key={f}>{f}</option>
                      ))}
                    </select>
                    <select
                      value={cadAtletaForm.equipe}
                      onChange={(e) => setCadAtletaForm({ ...cadAtletaForm, equipe: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-white"
                    >
                      {equipes.map((eq) => (
                        <option key={eq.id}>{eq.nome}</option>
                      ))}
                    </select>
                    <label className="flex items-center gap-2 text-xs text-zinc-400 bg-zinc-950 border border-dashed border-zinc-700 rounded-xl px-3 py-2.5 cursor-pointer">
                      <Upload className="w-4 h-4" />
                      <span>Foto de perfil (opcional)</span>
                      <input type="file" accept="image/*" onChange={handleFotoAtleta} className="hidden" />
                    </label>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs"
                    >
                      Concluir Cadastro
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    {atletaAtual.foto ? (
                      <img
                        src={atletaAtual.foto}
                        alt={atletaAtual.nome}
                        className="w-14 h-14 rounded-full object-cover border-2 border-amber-500"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-zinc-800 flex items-center justify-center">
                        <User className="w-7 h-7 text-amber-400" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-black text-lg">{atletaAtual.nome}</h3>
                      <p className="text-xs text-zinc-400">
                        {atletaAtual.equipe} • Faixa {atletaAtual.faixa} • {atletaAtual.sexo} •{' '}
                        {getDivisaoIdade(calcularIdade(atletaAtual.dataNascimento))}
                        {atletaAtual.peso ? ` • Peso: ${atletaAtual.peso}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setEditAtletaModal({ ...atletaAtual })}
                      className="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 hover:bg-amber-500/30 text-xs font-bold flex items-center gap-2"
                    >
                      <Edit3 className="w-4 h-4" /> Editar Perfil
                    </button>
                    <button
                      onClick={() => setAtletaAtual(null)}
                      className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" /> Sair
                    </button>
                  </div>
                </div>

                {/* Nova Inscrição */}
                <form
                  onSubmit={handleInscrever}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4"
                >
                  <h4 className="font-black uppercase text-base">Fazer Nova Inscrição</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <select
                      value={inscForm.campeonatoId}
                      onChange={(e) => setInscForm({ ...inscForm, campeonatoId: e.target.value })}
                      className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-3 text-white"
                    >
                      {campeonatos.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.titulo}
                        </option>
                      ))}
                    </select>
                    <select
                      value={inscForm.modalidade}
                      onChange={(e) => setInscForm({ ...inscForm, modalidade: e.target.value })}
                      className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-3 text-white"
                    >
                      <option value="Gi">GI (Com Kimono)</option>
                      <option value="No-Gi">NO-GI (Sem Kimono)</option>
                    </select>
                  </div>

                  <div className="bg-zinc-950 border border-blue-500/40 p-4 rounded-xl space-y-2">
                    <label className="text-[11px] font-black uppercase text-blue-400 block">
                      Escolha sua Categoria de Peso ({atletaAtual.sexo || 'Masculino'} •{' '}
                      {getDivisaoIdade(calcularIdade(atletaAtual.dataNascimento))})
                    </label>
                    <select
                      value={inscForm.categoriaPeso}
                      onChange={(e) => setInscForm({ ...inscForm, categoriaPeso: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-3 text-white font-bold"
                    >
                      {getTabelaPeso(
                        inscForm.modalidade,
                        atletaAtual.sexo || 'Masculino',
                        getDivisaoIdade(calcularIdade(atletaAtual.dataNascimento))
                      ).map((p) => (
                        <option key={p.id} value={p.nome}>
                          {p.nome} ({Number(p.max) >= 999 ? 'Livre / Acima' : `Até ${p.max} kg`})
                        </option>
                      ))}
                    </select>
                  </div>

                  <label className="flex items-center gap-2 text-sm text-zinc-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={inscForm.absoluto}
                      onChange={(e) => setInscForm({ ...inscForm, absoluto: e.target.checked })}
                      className="w-4 h-4 accent-amber-500"
                    />
                    Desejo participar também da categoria <strong>ABSOLUTO</strong>
                  </label>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 font-black uppercase text-sm"
                  >
                    Confirmar Inscrição e Emitir Comprovante
                  </button>
                </form>

                {/* Minhas Inscrições */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-3">
                  <h4 className="font-black uppercase text-base">Minhas Inscrições</h4>
                  {inscricoes.filter((i) => i.atletaId === atletaAtual.id).length === 0 ? (
                    <p className="text-xs text-zinc-400">Nenhuma inscrição ainda.</p>
                  ) : (
                    inscricoes
                      .filter((i) => i.atletaId === atletaAtual.id)
                      .map((i) => (
                        <div
                          key={i.id}
                          className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-wrap justify-between items-center gap-3"
                        >
                          <div>
                            <p className="font-bold text-sm">
                              {i.campeonatoTitulo} — {i.modalidade}
                            </p>
                            <p className="text-xs text-zinc-400">
                              Categoria: {i.categoriaPeso} ({i.divisaoIdade}) • Status:{' '}
                              <span className="text-amber-400">{i.status}</span>
                            </p>
                          </div>
                          <button
                            onClick={() => setComprovante(i)}
                            className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-bold flex items-center gap-1"
                          >
                            <Printer className="w-3.5 h-3.5" /> Comprovante
                          </button>
                        </div>
                      ))
                  )}
                </div>

                {/* Meu Ranking */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-2">
                    <h4 className="font-black uppercase text-sm text-amber-400 flex items-center gap-2">
                      <Trophy className="w-4 h-4" /> Meu Ranking Geral
                    </h4>
                    {(() => {
                      const idx = rankingAtletas.findIndex((a) => a.id === atletaAtual.id);
                      if (idx === -1) {
                        return (
                          <p className="text-xs text-zinc-400">
                            Você ainda não pontuou no ranking geral.
                          </p>
                        );
                      }
                      const me = rankingAtletas[idx];
                      return (
                        <p className="text-sm text-zinc-200">
                          Posição: <strong className="text-amber-400">{idx + 1}º lugar</strong> •{' '}
                          <strong>{me.pontos} pts</strong>
                        </p>
                      );
                    })()}
                  </div>

                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-2">
                    <h4 className="font-black uppercase text-sm text-emerald-400 flex items-center gap-2">
                      <Star className="w-4 h-4" /> Meu Ranking por Academia
                    </h4>
                    {(() => {
                      const idx = rankingEquipes.findIndex((eq) => eq.nome === atletaAtual.equipe);
                      if (idx === -1) {
                        return (
                          <p className="text-xs text-zinc-400">
                            Sua academia ainda não aparece no ranking.
                          </p>
                        );
                      }
                      const eq = rankingEquipes[idx];
                      return (
                        <p className="text-sm text-zinc-200">
                          {eq.nome}: <strong className="text-emerald-400">{idx + 1}º lugar</strong> •{' '}
                          <strong>{eq.pontos} pts</strong>
                        </p>
                      );
                    })()}
                  </div>
                </div>

                {/* Minhas Chaves no Campeonato */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
                  <h4 className="font-black uppercase text-base">Minhas Chaves no Campeonato</h4>
                  {chavesOrdenadas.filter(
                    (ch) =>
                      ch.publica !== false &&
                      ch.atletasPool?.some((a) => a.atletaId === atletaAtual.id || a.id === atletaAtual.id)
                  ).length === 0 ? (
                    <p className="text-xs text-zinc-400">
                      Sua chave ainda não foi sorteada ou está privada.
                    </p>
                  ) : (
                    chavesOrdenadas
                      .filter(
                        (ch) =>
                          ch.publica !== false &&
                          ch.atletasPool?.some(
                            (a) => a.atletaId === atletaAtual.id || a.id === atletaAtual.id
                          )
                      )
                      .map((ch) => (
                        <div
                          key={ch.id}
                          className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-3"
                        >
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-black uppercase text-amber-400">
                              {ch.modalidade} • {ch.sexo} • {ch.divisaoIdade} • {ch.categoriaPeso}
                            </span>
                            <button
                              onClick={() => window.print()}
                              className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-[11px] font-bold flex items-center gap-1"
                            >
                              <Printer className="w-3 h-3" /> Imprimir
                            </button>
                          </div>
                          <div className="flex gap-4 overflow-x-auto pb-1">
                            {ch.rodadas.map((rodada, rIdx) => (
                              <div key={rIdx} className="min-w-[200px] space-y-2">
                                <p className="text-[10px] font-black uppercase text-zinc-400">
                                  {rIdx === ch.rodadas.length - 1 ? 'Final' : `Rodada ${rIdx + 1}`}
                                </p>
                                {rodada.map((m) => (
                                  <div
                                    key={m.id}
                                    className="bg-zinc-900 border border-zinc-800 rounded-lg p-1.5 space-y-1 text-xs"
                                  >
                                    <div
                                      className={`p-1.5 rounded ${
                                        m.vencedorId === m.atletaA?.id && m.atletaA
                                          ? 'bg-emerald-600/20 border border-emerald-500 font-bold'
                                          : 'bg-zinc-950'
                                      }`}
                                    >
                                      {m.atletaA ? m.atletaA.nome : 'A definir / BYE'}
                                    </div>
                                    <div
                                      className={`p-1.5 rounded ${
                                        m.vencedorId === m.atletaB?.id && m.atletaB
                                          ? 'bg-emerald-600/20 border border-emerald-500 font-bold'
                                          : 'bg-zinc-950'
                                      }`}
                                    >
                                      {m.atletaB ? m.atletaB.nome : 'A definir / BYE'}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))
                  )}
                </div>

                {/* Admin: Eventos */}
              </div>
            )}
          </div>
        )}

        {/* ================= PAINEL ADMIN ================= */}
        {activeTab === 'admin' && (
          <div className="space-y-6">
            {!adminAuthed ? (
              <form
                onSubmit={handleAdminLogin}
                className="max-w-sm mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-4 text-center"
              >
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
                  <Lock className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-black uppercase">Acesso Administrador</h2>
                <input
                  type="password"
                  placeholder="Digite o PIN (padrão: 2026)"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-center text-white font-bold tracking-widest"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-black uppercase text-xs"
                >
                  Entrar no Painel
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'eventos', label: 'Eventos' },
                      { id: 'inscricoes', label: 'Inscrições' },
                      { id: 'chaves', label: 'Chaves & Sorteio' },
                      { id: 'tabelas', label: 'Tabelas de Peso' },
                      { id: 'equipes', label: 'Equipes' },
                      { id: 'seguranca', label: 'Senha Admin' },
                    ].map((st) => (
                      <button
                        key={st.id}
                        onClick={() => setAdminSubTab(st.id)}
                        className={`px-3 py-2 rounded-xl text-xs font-black uppercase transition ${
                          adminSubTab === st.id
                            ? 'bg-amber-500 text-zinc-950'
                            : 'bg-zinc-950 text-zinc-300 hover:bg-zinc-800'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setAdminAuthed(false)}
                    className="px-3 py-2 rounded-xl bg-red-950/80 text-red-400 hover:bg-red-900 text-xs font-bold flex items-center gap-1.5"
                  >
                    <LogOut className="w-4 h-4" /> Sair
                  </button>
                </div>

                {/* Admin: Eventos */}
                {adminSubTab === 'eventos' && (
                  <div className="grid lg:grid-cols-2 gap-6">
                    <form
                      onSubmit={handleSalvarEvento}
                      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3"
                    >
                      <h3 className="font-black uppercase text-sm">Criar / Editar Evento</h3>
                      <input
                        placeholder="Título do evento"
                        value={campForm.titulo}
                        onChange={(e) => setCampForm({ ...campForm, titulo: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="date"
                          value={campForm.data}
                          onChange={(e) => setCampForm({ ...campForm, data: e.target.value })}
                          className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm"
                        />
                        <input
                          placeholder="Valor"
                          value={campForm.valor}
                          onChange={(e) => setCampForm({ ...campForm, valor: e.target.value })}
                          className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm"
                        />
                      </div>
                      <input
                        placeholder="Local"
                        value={campForm.local}
                        onChange={(e) => setCampForm({ ...campForm, local: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm"
                      />
                      <textarea
                        rows={4}
                        placeholder="Edital do evento (regras, pesagem, premiação, cronograma...)"
                        value={campForm.edital || ''}
                        onChange={(e) => setCampForm({ ...campForm, edital: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white"
                      />
                      <label className="flex items-center gap-2 text-xs text-zinc-400 bg-zinc-950 border border-dashed border-zinc-700 rounded-xl px-3 py-2.5 cursor-pointer">
                        <Upload className="w-4 h-4" />
                        <span>Subir banner do evento</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleBannerUpload}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs"
                      >
                        Salvar Evento
                      </button>
                    </form>

                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setAdminEventosView('ativos')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase ${
                            adminEventosView === 'ativos'
                              ? 'bg-amber-500 text-zinc-950'
                              : 'bg-zinc-900 text-zinc-300'
                          }`}
                        >
                          Ativos
                        </button>
                        <button
                          onClick={() => setAdminEventosView('finalizados')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase ${
                            adminEventosView === 'finalizados'
                              ? 'bg-red-600 text-white'
                              : 'bg-zinc-900 text-zinc-300'
                          }`}
                        >
                          Eventos Finalizados
                        </button>
                      </div>
                      {campeonatos
                        .filter((c) =>
                          adminEventosView === 'finalizados'
                            ? c.status === 'Evento Finalizado'
                            : c.status !== 'Evento Finalizado'
                        )
                        .map((c) => (
                          <div
                            key={c.id}
                            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3"
                          >
                            <div className="flex justify-between items-start gap-2">
                              <div>
                                <h4 className="font-black uppercase text-sm">{c.titulo}</h4>
                                <p className="text-xs text-zinc-400">
                                  {c.data} • {c.valor} • {c.local}
                                </p>
                              </div>
                              <span
                                className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                                  c.status === 'Evento Finalizado'
                                    ? 'bg-red-500/20 text-red-400'
                                    : c.status === 'Inscrições Abertas'
                                    ? 'bg-emerald-500/20 text-emerald-400'
                                    : 'bg-amber-500/20 text-amber-400'
                                }`}
                              >
                                {c.status}
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() => setCampForm({ ...c })}
                                className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-bold flex items-center gap-1"
                              >
                                <Edit3 className="w-3.5 h-3.5 text-amber-400" /> Editar
                              </button>
                              {c.status !== 'Evento Finalizado' && (
                                <>
                                  {c.status === 'Inscrições Abertas' ? (
                                    <button
                                      onClick={() =>
                                        handleToggleStatusInscricoes(c.id, 'Inscrições Encerradas')
                                      }
                                      className="px-3 py-1.5 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-400 hover:bg-amber-500/30 text-xs font-bold"
                                    >
                                      Finalizar Inscrições
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() =>
                                        handleToggleStatusInscricoes(c.id, 'Inscrições Abertas')
                                      }
                                      className="px-3 py-1.5 rounded-lg bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-600/30 text-xs font-bold"
                                    >
                                      Abrir Inscrições
                                    </button>
                                  )}
                                  <button
                                    onClick={() => handleFinalizarEventoComPin(c)}
                                    className="px-3 py-1.5 rounded-lg bg-red-600/20 border border-red-500/40 text-red-400 hover:bg-red-600/30 text-xs font-bold flex items-center gap-1"
                                  >
                                    <Lock className="w-3 h-3" /> Finalizar Evento
                                  </button>
                                </>
                              )}
                              <button
                                onClick={() =>
                                  setCampeonatos((prev) => prev.filter((x) => x.id !== c.id))
                                }
                                className="px-3 py-1.5 rounded-lg bg-red-950 text-red-400 hover:bg-red-900 text-xs font-bold ml-auto"
                                title="Apagar Evento"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                {/* Admin: Senha & Período do Ranking */}
                {adminSubTab === 'seguranca' && (
                  <div className="grid md:grid-cols-2 gap-6">
                    <form
                      onSubmit={handleAlterarPin}
                      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3"
                    >
                      <h3 className="font-black uppercase text-sm">Alterar Senha (PIN) de Admin</h3>
                      <input
                        type="password"
                        placeholder="Nova senha (mín. 4 dígitos)"
                        value={novoPin}
                        onChange={(e) => setNovoPin(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
                      />
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs"
                      >
                        Salvar Nova Senha
                      </button>
                    </form>

                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3">
                      <h3 className="font-black uppercase text-sm">Período do Ranking</h3>
                      <p className="text-xs text-zinc-400">
                        Temporada atual: <strong className="text-amber-400">{rankConfig.dataInicio}</strong> até{' '}
                        <strong className="text-amber-400">{rankConfig.dataFim}</strong>
                      </p>
                      {!rankConfig.finalizado ? (
                        <button
                          type="button"
                          onClick={() =>
                            abrirConfirmacaoPin(
                              'Finalizar Ranking Imediatamente',
                              'Digite a senha de Admin para encerrar imediatamente a temporada atual dos ranks.',
                              () => {
                                setRankConfig((p) => ({ ...p, finalizado: true }));
                                showToast('Ranking finalizado com sucesso!');
                              }
                            )
                          }
                          className="w-full py-2.5 rounded-xl bg-red-600/20 border border-red-500/40 text-red-400 hover:bg-red-600/30 font-black uppercase text-xs flex items-center justify-center gap-1.5"
                        >
                          <Lock className="w-3.5 h-3.5" /> Finalizar Rank Imediatamente
                        </button>
                      ) : (
                        <form
                          onSubmit={handleAgendarNovoRank}
                          className="pt-3 mt-3 border-t border-zinc-800 space-y-3"
                        >
                          <h4 className="font-black uppercase text-xs text-blue-400">
                            Agendar Novo Ranking
                          </h4>
                          <p className="text-[11px] text-zinc-400">
                            O ranking antigo continuará visível na aba Ranking até a data de início
                            do novo ranking entrar em vigor.
                          </p>
                          {novoRankAgendado && (
                            <div className="bg-blue-950/40 border border-blue-500/40 rounded-xl p-2.5 text-[11px] text-blue-300">
                              <strong>Agendado:</strong> {novoRankAgendado.dataInicio} até{' '}
                              {novoRankAgendado.dataFim}
                            </div>
                          )}
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[10px] font-black uppercase text-zinc-400">
                                Novo Início
                              </label>
                              <input
                                type="date"
                                value={novoRankForm.dataInicio}
                                onChange={(e) =>
                                  setNovoRankForm({ ...novoRankForm, dataInicio: e.target.value })
                                }
                                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] font-black uppercase text-zinc-400">
                                Novo Fim
                              </label>
                              <input
                                type="date"
                                value={novoRankForm.dataFim}
                                onChange={(e) =>
                                  setNovoRankForm({ ...novoRankForm, dataFim: e.target.value })
                                }
                                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white"
                              />
                            </div>
                          </div>
                          <button
                            type="submit"
                            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black uppercase text-xs"
                          >
                            Agendar / Iniciar Novo Rank
                          </button>
                        </form>
                      )}
                    </div>

                    {/* Logo do Site (com senha de Admin) */}
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3">
                      <h3 className="font-black uppercase text-sm">Logo ao Lado do Nome do Site</h3>
                      <div className="flex items-center gap-3">
                        {siteLogo ? (
                          <img
                            src={siteLogo}
                            alt="Logo"
                            className="w-14 h-14 rounded-xl object-cover border border-amber-500/40"
                          />
                        ) : (
                          <div className="w-14 h-14 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                            <Shield className="w-7 h-7 text-amber-400" />
                          </div>
                        )}
                        <div className="flex flex-wrap gap-2">
                          <label className="px-3 py-2 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs cursor-pointer flex items-center gap-1.5">
                            <Upload className="w-3.5 h-3.5" /> Colocar / Trocar Foto
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                const reader = new FileReader();
                                reader.onload = () => {
                                  const dataUrl = reader.result;
                                  abrirConfirmacaoPin(
                                    'Alterar Logo do Site',
                                    'Digite a senha de Admin para aplicar a nova foto ao lado do nome do site.',
                                    () => {
                                      setSiteLogo(dataUrl);
                                      showToast('Logo do site atualizada!');
                                    }
                                  );
                                };
                                reader.readAsDataURL(file);
                                e.target.value = '';
                              }}
                            />
                          </label>
                          {siteLogo && (
                            <button
                              type="button"
                              onClick={() =>
                                abrirConfirmacaoPin(
                                  'Remover Logo do Site',
                                  'Digite a senha de Admin para remover a foto ao lado do nome do site.',
                                  () => {
                                    setSiteLogo('');
                                    showToast('Logo do site removida!');
                                  }
                                )
                              }
                              className="px-3 py-2 rounded-xl bg-red-950 border border-red-500/40 text-red-400 font-black uppercase text-xs flex items-center gap-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Remover
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Instagram das Equipes & WhatsApp (com senha de Admin) */}
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
                      <h3 className="font-black uppercase text-sm">
                        Instagram das Equipes (3 Espaços) & WhatsApp
                      </h3>
                      <div className="space-y-3">
                        {instagramEquipes.map((ig, idx) => (
                          <div
                            key={ig.id}
                            className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 space-y-2"
                          >
                            <div className="flex items-center gap-3">
                              {ig.foto ? (
                                <img
                                  src={ig.foto}
                                  alt={ig.nome}
                                  className="w-10 h-10 rounded-full object-cover border border-amber-500/40"
                                />
                              ) : (
                                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-black text-amber-400">
                                  IG {idx + 1}
                                </div>
                              )}
                              <label className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-[11px] font-bold cursor-pointer">
                                Subir Foto
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    const reader = new FileReader();
                                    reader.onload = () => {
                                      setInstagramEquipes((prev) =>
                                        prev.map((item) =>
                                          item.id === ig.id
                                            ? { ...item, foto: reader.result }
                                            : item
                                        )
                                      );
                                    };
                                    reader.readAsDataURL(file);
                                    e.target.value = '';
                                  }}
                                />
                              </label>
                            </div>
                            <input
                              placeholder={`Nome da equipe ${idx + 1}`}
                              value={ig.nome}
                              onChange={(e) =>
                                setInstagramEquipes((prev) =>
                                  prev.map((item) =>
                                    item.id === ig.id ? { ...item, nome: e.target.value } : item
                                  )
                                )
                              }
                              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-white"
                            />
                            <input
                              placeholder="Link do Instagram (https://instagram.com/...)"
                              value={ig.link}
                              onChange={(e) =>
                                setInstagramEquipes((prev) =>
                                  prev.map((item) =>
                                    item.id === ig.id ? { ...item, link: e.target.value } : item
                                  )
                                )
                              }
                              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-white"
                            />
                          </div>
                        ))}
                      </div>
                      <div>
                        <label className="text-[10px] font-black uppercase text-zinc-400">
                          WhatsApp (somente números com DDD, ex: 5591999990000)
                        </label>
                        <input
                          placeholder="5591999990000"
                          value={whatsappContato}
                          onChange={(e) => setWhatsappContato(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-white mt-1"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          abrirConfirmacaoPin(
                            'Salvar Redes Sociais',
                            'Digite a senha de Admin para confirmar as alterações no Instagram das equipes e WhatsApp.',
                            () => showToast('Redes sociais salvas com sucesso!')
                          )
                        }
                        className="w-full py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs flex items-center justify-center gap-1.5"
                      >
                        <Lock className="w-3.5 h-3.5" /> Salvar Redes Sociais (Exige Senha)
                      </button>
                    </div>
                  </div>
                )}

                {/* Admin: Inscrições */}
                {adminSubTab === 'inscricoes' && (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-black uppercase text-sm">
                        {showInscAnteriores
                          ? 'Inscrições de Eventos Finalizados (Arquivo)'
                          : 'Gerenciar Inscrições (Eventos Ativos)'}
                      </h3>
                      <button
                        onClick={() => {
                          if (showInscAnteriores) {
                            setShowInscAnteriores(false);
                          } else {
                            abrirConfirmacaoPin(
                              'Acessar Inscrições Anteriores',
                              'Digite a senha de Admin para visualizar as inscrições de eventos já finalizados.',
                              () => setShowInscAnteriores(true)
                            );
                          }
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase flex items-center gap-1.5 border ${
                          showInscAnteriores
                            ? 'bg-zinc-800 border-zinc-700 text-zinc-200 hover:bg-zinc-700'
                            : 'bg-red-950/60 border-red-500/40 text-red-300 hover:bg-red-900/60'
                        }`}
                      >
                        <Lock className="w-3.5 h-3.5" />
                        {showInscAnteriores
                          ? 'Voltar p/ Eventos Ativos'
                          : 'Inscrições de Eventos Anteriores'}
                      </button>
                    </div>

                    {(() => {
                      const idsFinalizados = new Set(
                        campeonatos
                          .filter((c) => c.status === 'Evento Finalizado')
                          .map((c) => c.id)
                      );
                      const filtradas = inscricoes.filter((ins) =>
                        showInscAnteriores
                          ? idsFinalizados.has(ins.campeonatoId)
                          : !idsFinalizados.has(ins.campeonatoId)
                      );

                      if (filtradas.length === 0) {
                        return (
                          <p className="text-xs text-zinc-400 py-4 text-center">
                            {showInscAnteriores
                              ? 'Nenhuma inscrição arquivada de eventos finalizados.'
                              : 'Nenhuma inscrição em eventos ativos no momento.'}
                          </p>
                        );
                      }

                      return filtradas.map((ins) => (
                      <div
                        key={ins.id}
                        className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-wrap justify-between items-center gap-3"
                      >
                        <div>
                          <p className="font-bold text-sm">
                            {ins.nome} ({ins.equipe})
                          </p>
                          <p className="text-xs text-zinc-400">
                            {ins.modalidade} • {ins.sexo} • {ins.divisaoIdade} • {ins.categoriaPeso}{' '}
                            • Faixa {ins.faixa}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${
                              ins.status === 'Confirmado'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : 'bg-amber-500/20 text-amber-400'
                            }`}
                          >
                            {ins.status}
                          </span>
                          {['Roxa', 'Marrom', 'Preta'].includes(ins.faixa) && (
                            <button
                              onClick={() => handleToggleCategoriaEspecial(ins)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase flex items-center gap-1 border ${
                                ins.categoriaPeso === 'ESPECIAL'
                                  ? 'bg-purple-600/20 border-purple-500/50 text-purple-300 hover:bg-purple-600/30'
                                  : 'bg-zinc-800 border-amber-500/40 text-amber-400 hover:bg-zinc-700'
                              }`}
                              title="Somente Adm com senha"
                            >
                              <Lock className="w-3 h-3" />
                              {ins.categoriaPeso === 'ESPECIAL'
                                ? 'Voltar ao Peso'
                                : 'Mover p/ ESPECIAL'}
                            </button>
                          )}
                          {ins.status !== 'Confirmado' && (
                            <button
                              onClick={() =>
                                setInscricoes((prev) =>
                                  prev.map((x) =>
                                    x.id === ins.id ? { ...x, status: 'Confirmado' } : x
                                  )
                                )
                              }
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-xs font-bold"
                            >
                              Confirmar
                            </button>
                          )}
                          <button
                            onClick={() => setEditInscModal({ ...ins })}
                            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-amber-400"
                            title="Editar Inscrição"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              setInscricoes((prev) => prev.filter((x) => x.id !== ins.id))
                            }
                            className="p-1.5 rounded-lg bg-red-950 text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      ));
                    })()}
                  </div>
                )}

                {/* Admin: Chaves & Sorteio */}
                {adminSubTab === 'chaves' && (
                  <div className="space-y-4">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex flex-wrap gap-3 items-end">
                      <select
                        value={chaveForm.campeonatoId}
                        onChange={(e) =>
                          setChaveForm({ ...chaveForm, campeonatoId: e.target.value })
                        }
                        className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs"
                      >
                        {campeonatos.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.titulo}
                          </option>
                        ))}
                      </select>
                      <button
                        onClick={handleSortearChave}
                        className="px-5 py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs flex items-center gap-2"
                      >
                        <Shuffle className="w-4 h-4" /> Sortear Categoria
                      </button>
                      <button
                        onClick={handleSorteioGeral}
                        className="px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-black uppercase text-xs flex items-center gap-2"
                      >
                        <Shuffle className="w-4 h-4" /> Sorteio Geral (Todas)
                      </button>
                      <div className="flex gap-2 ml-auto">
                        <button
                          onClick={() => setAdminChaveView('andamento')}
                          className={`px-3 py-2 rounded-xl text-xs font-black uppercase ${
                            adminChaveView === 'andamento'
                              ? 'bg-amber-500 text-zinc-950'
                              : 'bg-zinc-950 text-zinc-300'
                          }`}
                        >
                          Em Andamento
                        </button>
                        <button
                          onClick={() => setAdminChaveView('finalizadas')}
                          className={`px-3 py-2 rounded-xl text-xs font-black uppercase ${
                            adminChaveView === 'finalizadas'
                              ? 'bg-emerald-500 text-zinc-950'
                              : 'bg-zinc-950 text-zinc-300'
                          }`}
                        >
                          Chaves Finalizadas
                        </button>
                      </div>
                    </div>

                    {/* Juntar Categorias */}
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3">
                      <h4 className="font-black uppercase text-xs text-amber-400">
                        Juntar (Mesclar) Categorias
                      </h4>
                      <div className="flex flex-wrap gap-2 items-center">
                        <input
                          placeholder="Categoria de origem"
                          value={mergeForm.origem}
                          onChange={(e) => setMergeForm({ ...mergeForm, origem: e.target.value })}
                          className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs"
                        />
                        <input
                          placeholder="Categoria de destino"
                          value={mergeForm.destino}
                          onChange={(e) => setMergeForm({ ...mergeForm, destino: e.target.value })}
                          className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs"
                        />
                        <button
                          onClick={handleJuntarCategorias}
                          className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs"
                        >
                          Juntar
                        </button>
                      </div>
                    </div>

                    {chavesOrdenadas
                      .filter(
                        (ch) =>
                          ch.campeonatoId === chaveForm.campeonatoId &&
                          (adminChaveView === 'finalizadas' ? ch.finalizada : !ch.finalizada)
                      )
                      .map((ch) => {
                        const podio = ch.finalizada ? calcularPodioPelaChave(ch) : null;
                        return (
                          <div
                            key={ch.id}
                            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3"
                          >
                            <div className="flex flex-wrap justify-between items-center gap-2">
                              <h4 className="font-black uppercase text-sm">
                                {ch.divisaoIdade} • {ch.modalidade} • {ch.sexo} • {ch.categoriaPeso}
                                {ch.finalizada && (
                                  <span className="ml-2 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px]">
                                    Finalizada
                                  </span>
                                )}
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                <button
                                  onClick={() => handleToggleChavePublica(ch.id)}
                                  className={`px-3 py-1 rounded-lg text-xs font-bold ${
                                    ch.publica === false
                                      ? 'bg-red-950 text-red-400 border border-red-800'
                                      : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                                  }`}
                                >
                                  {ch.publica === false ? 'Privada' : 'Pública'}
                                </button>
                                {!ch.finalizada && (
                                  <button
                                    onClick={() => handleFinalizarCategoria(ch)}
                                    className="px-3 py-1 rounded-lg bg-amber-500 text-zinc-950 text-xs font-black uppercase flex items-center gap-1"
                                  >
                                    <Lock className="w-3 h-3" /> Finalizar e Lançar Pontos
                                  </button>
                                )}
                                <button
                                  onClick={() => window.print()}
                                  className="px-3 py-1 rounded-lg bg-zinc-800 text-xs font-bold flex items-center gap-1"
                                >
                                  <Printer className="w-3.5 h-3.5" /> Imprimir
                                </button>
                              </div>
                            </div>

                            {podio && (podio.primeiro || podio.segundo || podio.terceiro) && (
                              <div className="grid sm:grid-cols-3 gap-3 bg-zinc-950 border border-amber-500/30 rounded-xl p-4">
                                <div className="text-center">
                                  <span className="text-[10px] font-black uppercase text-amber-400">
                                    1º Lugar (9 pts)
                                  </span>
                                  <p className="font-black text-sm mt-0.5">
                                    {podio.primeiro?.nome || '—'}
                                  </p>
                                  <p className="text-[11px] text-zinc-400">
                                    {podio.primeiro?.equipe || ''}
                                  </p>
                                </div>
                                <div className="text-center">
                                  <span className="text-[10px] font-black uppercase text-zinc-300">
                                    2º Lugar (3 pts)
                                  </span>
                                  <p className="font-black text-sm mt-0.5">
                                    {podio.segundo?.nome || '—'}
                                  </p>
                                  <p className="text-[11px] text-zinc-400">
                                    {podio.segundo?.equipe || ''}
                                  </p>
                                </div>
                                <div className="text-center">
                                  <span className="text-[10px] font-black uppercase text-orange-400">
                                    3º Lugar (1 pt)
                                  </span>
                                  <p className="font-black text-sm mt-0.5">
                                    {podio.terceiro?.nome || '—'}
                                  </p>
                                  <p className="text-[11px] text-zinc-400">
                                    {podio.terceiro?.equipe || ''}
                                  </p>
                                </div>
                              </div>
                            )}

                            <div className="flex gap-5 overflow-x-auto pb-2">
                              {ch.rodadas.map((rodada, rIdx) => (
                                <div key={rIdx} className="min-w-[230px] space-y-2">
                                  <p className="text-[10px] font-black uppercase text-zinc-400">
                                    {rIdx === ch.rodadas.length - 1 ? 'Final' : `Rodada ${rIdx + 1}`}
                                  </p>
                                  {rodada.map((m, mIdx) => (
                                    <div
                                      key={m.id}
                                      className="bg-zinc-950 border border-zinc-800 rounded-xl p-2 space-y-1 text-xs"
                                    >
                                      <button
                                        disabled={!m.atletaA || ch.finalizada}
                                        onClick={() =>
                                          m.atletaA &&
                                          handleMarcarVencedor(ch.id, rIdx, mIdx, m.atletaA)
                                        }
                                        className={`w-full text-left p-2 rounded-lg transition ${
                                          m.vencedorId === m.atletaA?.id && m.atletaA
                                            ? 'bg-emerald-600 text-white font-bold'
                                            : 'bg-zinc-900 hover:bg-zinc-800'
                                        }`}
                                      >
                                        {m.atletaA ? m.atletaA.nome : 'BYE / A definir'}
                                      </button>
                                      <button
                                        disabled={!m.atletaB || ch.finalizada}
                                        onClick={() =>
                                          m.atletaB &&
                                          handleMarcarVencedor(ch.id, rIdx, mIdx, m.atletaB)
                                        }
                                        className={`w-full text-left p-2 rounded-lg transition ${
                                          m.vencedorId === m.atletaB?.id && m.atletaB
                                            ? 'bg-emerald-600 text-white font-bold'
                                            : 'bg-zinc-900 hover:bg-zinc-800'
                                        }`}
                                      >
                                        {m.atletaB ? m.atletaB.nome : 'BYE / A definir'}
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}

                {/* Admin: Tabelas de Peso Editáveis */}
                {adminSubTab === 'tabelas' && (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {['Gi', 'No-Gi'].map((m) => (
                        <button
                          key={m}
                          onClick={() => setAdminPesoMod(m)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase ${
                            adminPesoMod === m ? 'bg-amber-500 text-zinc-950' : 'bg-zinc-800'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                      {['Masculino', 'Feminino'].map((s) => (
                        <button
                          key={s}
                          onClick={() => setAdminPesoSexo(s)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase ${
                            adminPesoSexo === s ? 'bg-blue-600 text-white' : 'bg-zinc-800'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                      {['Até 15 anos', '16+ anos'].map((d) => (
                        <button
                          key={d}
                          onClick={() => setAdminPesoDiv(d)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase ${
                            adminPesoDiv === d ? 'bg-red-600 text-white' : 'bg-zinc-800'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <input
                        placeholder="Nome (ex: Pena)"
                        value={novoPesoItem.nome}
                        onChange={(e) => setNovoPesoItem({ ...novoPesoItem, nome: e.target.value })}
                        className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs"
                      />
                      <input
                        type="number"
                        step="0.1"
                        placeholder="Peso máx kg (999 = Livre)"
                        value={novoPesoItem.max}
                        onChange={(e) => setNovoPesoItem({ ...novoPesoItem, max: e.target.value })}
                        className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs"
                      />
                      <button
                        onClick={() => {
                          if (!novoPesoItem.nome.trim() || !novoPesoItem.max) return;
                          setTabelaPeso(adminPesoMod, adminPesoSexo, adminPesoDiv, (prev) => [
                            ...prev,
                            {
                              id: `p-${Date.now()}`,
                              nome: novoPesoItem.nome.trim(),
                              max: Number(novoPesoItem.max),
                            },
                          ]);
                          setNovoPesoItem({ nome: '', max: '' });
                          showToast('Categoria de peso adicionada!');
                        }}
                        className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs"
                      >
                        Adicionar Peso
                      </button>
                    </div>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
                      {getTabelaPeso(adminPesoMod, adminPesoSexo, adminPesoDiv).map((p) => (
                        <div
                          key={p.id}
                          className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 flex items-center justify-between gap-2"
                        >
                          <div>
                            <p className="font-bold text-xs text-amber-400">{p.nome}</p>
                            <p className="text-[11px] text-zinc-400">
                              {Number(p.max) >= 999 ? 'Livre / Acima' : `Até ${p.max} kg`}
                            </p>
                          </div>
                          <button
                            onClick={() =>
                              setTabelaPeso(adminPesoMod, adminPesoSexo, adminPesoDiv, (prev) =>
                                prev.filter((x) => x.id !== p.id)
                              )
                            }
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Admin: Equipes */}
                {adminSubTab === 'equipes' && (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <input
                        placeholder="Nome da equipe"
                        value={novaEquipe.nome}
                        onChange={(e) => setNovaEquipe({ ...novaEquipe, nome: e.target.value })}
                        className="flex-1 bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm"
                      />
                      <button
                        onClick={() => {
                          if (!novaEquipe.nome.trim()) return;
                          setEquipes((prev) => [
                            ...prev,
                            { id: `eq-${Date.now()}`, nome: novaEquipe.nome.trim(), mestre: '' },
                          ]);
                          setNovaEquipe({ nome: '', mestre: '' });
                        }}
                        className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs"
                      >
                        Adicionar
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {equipes.map((eq) => (
                        <div
                          key={eq.id}
                          className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 flex justify-between items-center"
                        >
                          <span className="font-bold text-sm">{eq.nome}</span>
                          <button
                            onClick={() =>
                              setEquipes((prev) => prev.filter((x) => x.id !== eq.id))
                            }
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}
          </div>
        )}
      </main>

      {/* MODAL EDITAR INSCRIÇÃO (ADMIN) */}
      {editInscModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSalvarEdicaoInscricao}
            className="bg-zinc-900 border border-amber-500/40 rounded-3xl p-6 max-w-md w-full space-y-3"
          >
            <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
              <h3 className="font-black uppercase text-amber-400">Editar Inscrição</h3>
              <button type="button" onClick={() => setEditInscModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              value={editInscModal.nome}
              onChange={(e) => setEditInscModal({ ...editInscModal, nome: e.target.value })}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm"
              placeholder="Nome"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={editInscModal.categoriaPeso}
                onChange={(e) =>
                  setEditInscModal({
                    ...editInscModal,
                    categoriaPeso: e.target.value,
                    peso: e.target.value,
                  })
                }
                className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white"
              >
                {getTabelaPeso(
                  editInscModal.modalidade || 'Gi',
                  editInscModal.sexo || 'Masculino',
                  editInscModal.divisaoIdade || '16+ anos'
                ).map((p) => (
                  <option key={p.id} value={p.nome}>
                    {p.nome} ({Number(p.max) >= 999 ? 'Livre / Acima' : `Até ${p.max} kg`})
                  </option>
                ))}
              </select>
              <select
                value={editInscModal.divisaoIdade}
                onChange={(e) =>
                  setEditInscModal({ ...editInscModal, divisaoIdade: e.target.value })
                }
                className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm"
              >
                <option value="Até 15 anos">Até 15 anos</option>
                <option value="16+ anos">16+ anos</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs"
            >
              Salvar Alterações
            </button>
          </form>
        </div>
      )}

      {/* MODAL EDITAR PERFIL (ATLETA) */}
      {editAtletaModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSalvarPerfilAtleta}
            className="bg-zinc-900 border border-amber-500/40 rounded-3xl p-6 max-w-md w-full space-y-3"
          >
            <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
              <h3 className="font-black uppercase text-amber-400">Editar Meus Dados</h3>
              <button type="button" onClick={() => setEditAtletaModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              {editAtletaModal.foto ? (
                <img
                  src={editAtletaModal.foto}
                  alt="Preview"
                  className="w-14 h-14 rounded-full object-cover border-2 border-amber-500"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-zinc-800 flex items-center justify-center">
                  <User className="w-7 h-7 text-amber-400" />
                </div>
              )}
              <label className="flex-1 flex items-center justify-center gap-2 text-xs text-zinc-300 bg-zinc-950 border border-dashed border-zinc-700 rounded-xl px-3 py-2.5 cursor-pointer hover:border-amber-500">
                <Upload className="w-4 h-4" />
                <span>Alterar foto de perfil</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFotoEditAtleta}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <label className="text-[10px] font-black uppercase text-zinc-400">Nome Completo</label>
              <input
                value={editAtletaModal.nome}
                onChange={(e) => setEditAtletaModal({ ...editAtletaModal, nome: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-black uppercase text-zinc-400">
                  Data de Nascimento
                </label>
                <input
                  type="date"
                  value={editAtletaModal.dataNascimento || ''}
                  onChange={(e) =>
                    setEditAtletaModal({ ...editAtletaModal, dataNascimento: e.target.value })
                  }
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-zinc-400">Peso (ex: 72 kg)</label>
                <input
                  placeholder="Ex: 72 kg"
                  value={editAtletaModal.peso || ''}
                  onChange={(e) => setEditAtletaModal({ ...editAtletaModal, peso: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-black uppercase text-zinc-400">Faixa</label>
                <select
                  value={editAtletaModal.faixa}
                  onChange={(e) =>
                    setEditAtletaModal({ ...editAtletaModal, faixa: e.target.value })
                  }
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white"
                >
                  {FAIXAS.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-zinc-400">Academia</label>
                <select
                  value={editAtletaModal.equipe}
                  onChange={(e) =>
                    setEditAtletaModal({ ...editAtletaModal, equipe: e.target.value })
                  }
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white"
                >
                  {equipes.map((eq) => (
                    <option key={eq.id}>{eq.nome}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs"
            >
              Salvar Meus Dados
            </button>
          </form>
        </div>
      )}

      {/* MODAL COMPROVANTE */}
      {comprovante && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-amber-500/40 text-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex justify-between items-start border-b border-zinc-800 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase text-amber-400">
                  Comprovante de Inscrição
                </span>
                <h3 className="text-lg font-black uppercase">{comprovante.campeonatoTitulo}</h3>
              </div>
              <button
                onClick={() => setComprovante(null)}
                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs space-y-1.5 text-zinc-300">
              <p><strong>Protocolo:</strong> {comprovante.protocolo}</p>
              <p><strong>Atleta:</strong> {comprovante.nome}</p>
              <p><strong>Equipe:</strong> {comprovante.equipe}</p>
              <p><strong>Modalidade:</strong> {comprovante.modalidade}</p>
              <p><strong>Categoria:</strong> {comprovante.categoriaPeso} ({comprovante.divisaoIdade})</p>
              <p><strong>Status:</strong> {comprovante.status}</p>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-black uppercase flex items-center justify-center gap-1"
              >
                <Printer className="w-3.5 h-3.5" /> Imprimir
              </button>
              <button
                onClick={() => setComprovante(null)}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 text-zinc-950 text-xs font-black uppercase"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CONFIRMAÇÃO DE SENHA ADMIN */}
      {confirmPinModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={executarConfirmacaoPin}
            className="bg-zinc-900 border border-amber-500/40 rounded-3xl p-6 max-w-sm w-full space-y-4 text-center shadow-2xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black uppercase text-amber-400">
              {confirmPinModal.title}
            </h3>
            <p className="text-xs text-zinc-300">{confirmPinModal.description}</p>
            <input
              type="password"
              autoFocus
              placeholder="Digite a senha de Admin"
              value={confirmPinInput}
              onChange={(e) => setConfirmPinInput(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2.5 text-center text-white font-bold tracking-widest"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmPinModal(null)}
                className="flex-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-black uppercase"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-black uppercase"
              >
                Confirmar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL EDITAL DO EVENTO */}
      {editalModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-amber-500/40 text-white rounded-3xl p-6 md:p-8 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex justify-between items-start border-b border-zinc-800 pb-3">
              <div>
                <span className="text-[10px] font-black uppercase text-amber-400">
                  Edital Oficial do Evento
                </span>
                <h3 className="text-xl font-black uppercase">{editalModal.titulo}</h3>
              </div>
              <button
                onClick={() => setEditalModal(null)}
                className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-sm text-zinc-200 whitespace-pre-line leading-relaxed max-h-[60vh] overflow-y-auto">
              {editalModal.edital}
            </div>
            <button
              onClick={() => setEditalModal(null)}
              className="w-full py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs"
            >
              Fechar Edital
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-zinc-800 bg-zinc-950 py-6 text-center text-xs text-zinc-500 print:hidden">
        © {new Date().getFullYear()} Super Dog Team x Alencar Top Team - Championship • Campeonatos Internos Mocajuba
      </footer>
    </div>
  );
}