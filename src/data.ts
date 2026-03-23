import { Patient, ChecklistSection } from './types';

const generateChecklist = (patient: Patient): ChecklistSection[] => [
  {
    title: '1. IDENTIFICAÇÃO',
    items: [
      { id: 'id-name', question: 'Qual o nome completo da paciente?', answer: patient.name, checked: true, required: true },
      { id: 'id-age', question: 'Qual a idade?', answer: `${patient.age} anos`, checked: true, required: true },
      { id: 'id-acomp', question: 'Possui acompanhante?', answer: 'Sim', checked: true },
    ]
  },
  {
    title: '2. DADOS DA GESTAÇÃO',
    onlyForGestante: true,
    items: [
      { id: 'gest-dum', question: 'Qual a data da última menstruação (DUM)?', answer: patient.clinicalData.dum || 'N/A', checked: true, required: true, onlyForGestante: true },
      { id: 'gest-dpp', question: 'Qual a data provável do parto (DPP)?', answer: patient.clinicalData.dpp || 'N/A', checked: true, required: true, onlyForGestante: true },
      { id: 'gest-ig', question: 'Qual a idade gestacional atual?', answer: patient.clinicalData.ig || 'N/A', checked: true, required: true, onlyForGestante: true },
      { id: 'gest-plan', question: 'A gestação foi planejada?', answer: patient.id === '1' ? 'Sim' : 'Não', checked: true, onlyForGestante: true },
      { id: 'gest-tipo', question: 'Tipo de gestação?', answer: 'Única', checked: true, onlyForGestante: true },
    ]
  },
  {
    title: '3. HISTÓRIA OBSTÉTRICA',
    items: [
      { id: 'obs-hist', question: 'História Obstétrica?', answer: patient.clinicalData.obstetricHistory || 'N/A', checked: true },
      { id: 'obs-comp', question: 'Houve complicações anteriores?', answer: 'Não', checked: true },
    ]
  },
  {
    title: '4. HISTÓRIA CLÍNICA',
    items: [
      { id: 'clin-cron', question: 'Possui doenças crônicas?', answer: 'Não', checked: true },
      { id: 'clin-med', question: 'Uso de medicamentos?', answer: patient.clinicalData.medications || 'Nenhum', checked: true },
      { id: 'clin-alerg', question: 'Alergias?', answer: 'Não', checked: true },
    ]
  },
  {
    title: '5. ANTECEDENTES FAMILIARES',
    items: [
      { id: 'fam-has', question: 'HAS na família?', answer: 'Sim', checked: true },
      { id: 'fam-dm', question: 'Diabetes na família?', answer: 'Sim', checked: true },
    ]
  },
  {
    title: '6. HÁBITOS DE VIDA',
    items: [
      { id: 'hab-tab', question: 'Tabagismo?', answer: 'Não', checked: true },
      { id: 'hab-etil', question: 'Álcool?', answer: 'Não', checked: true },
      { id: 'hab-drog', question: 'Drogas?', answer: 'Não', checked: true },
      { id: 'hab-diet', question: 'Como é a alimentação?', answer: patient.clinicalData.diet || 'N/A', checked: true },
      { id: 'hab-phys', question: 'Pratica atividade física?', answer: patient.clinicalData.physicalActivity || 'N/A', checked: true },
      { id: 'hab-freq', question: 'Frequência da atividade física?', answer: patient.clinicalData.activityFrequency || 'N/A', checked: true },
    ]
  },
  {
    title: '7. HISTÓRICO GINECOLÓGICO',
    items: [
      { id: 'gin-men', question: 'Qual a idade da menarca?', answer: patient.clinicalData.menarcheAge || 'N/A', checked: true },
      { id: 'gin-sex', question: 'Qual a idade da sexarca?', answer: patient.clinicalData.sexarcheAge || 'N/A', checked: true },
      { id: 'gin-cic', question: 'Como é o ciclo menstrual?', answer: patient.clinicalData.menstrualCycle || 'N/A', checked: true },
      { id: 'gin-dur', question: 'Qual a duração do ciclo (em dias)?', answer: patient.clinicalData.cycleDuration || 'N/A', checked: true },
      { id: 'gin-flux', question: 'Qual a duração do fluxo menstrual?', answer: patient.clinicalData.flowDuration || 'N/A', checked: true },
      { id: 'gin-ant', question: 'Faz uso de anticoncepcional?', answer: patient.clinicalData.contraceptiveUse || 'N/A', checked: true },
      { id: 'gin-prev', question: 'Já utilizou método contraceptivo anteriormente?', answer: patient.clinicalData.previousContraceptive || 'N/A', checked: true },
      { id: 'gin-ist', question: 'Histórico de infecções sexualmente transmissíveis (IST)?', answer: patient.clinicalData.istHistory || 'N/A', checked: true },
    ]
  },
  {
    title: '8. SAÚDE MENTAL',
    items: [
      { id: 'ment-emoc', question: 'Ansiedade/depressão?', answer: patient.clinicalData.mentalHealth || 'Não', checked: true },
      { id: 'ment-apoio', question: 'Rede de apoio?', answer: patient.clinicalData.supportNetwork || 'Boa', checked: true },
    ]
  },
  {
    title: '9. EXAME FÍSICO',
    items: [
      { id: 'phys-pa', question: 'Qual a pressão arterial?', answer: patient.clinicalData.pa, checked: true, required: true },
      { id: 'phys-gen', question: 'Estado geral?', answer: 'Bom estado geral', checked: true },
    ]
  },
  {
    title: '10. EXAME OBSTÉTRICO',
    onlyForGestante: true,
    items: [
      { id: 'obs-au', question: 'Qual a altura uterina?', answer: patient.clinicalData.au || 'N/A', checked: true, onlyForGestante: true },
      { id: 'obs-bcf', question: 'Frequência cardíaca fetal?', answer: patient.clinicalData.bcf || 'N/A', checked: true, onlyForGestante: true },
      { id: 'obs-mov', question: 'Movimentos fetais?', answer: 'Presentes', checked: true, onlyForGestante: true },
    ]
  },
  {
    title: '11. EXAMES',
    items: [
      { id: 'exam-vdrl', question: 'VDRL?', answer: patient.exams.find(e => e.name === 'VDRL')?.result || 'Não realizado', checked: true },
      { id: 'exam-fta', question: 'FTA-Abs?', answer: patient.exams.find(e => e.name === 'FTA-Abs')?.result || 'Não realizado', checked: true },
      { id: 'exam-hiv', question: 'HIV?', answer: patient.exams.find(e => e.name === 'HIV')?.result || 'Não realizado', checked: true },
    ]
  },
  {
    title: '12. IMUNIZAÇÃO',
    items: [
      { id: 'vac-dtpa', question: 'dTpa?', answer: patient.vaccines.find(v => v.name === 'dTpa')?.status === 'Em dia' ? 'Atualizada' : 'Pendente', checked: true },
      { id: 'vac-flu', question: 'Influenza?', answer: 'Atualizada', checked: true },
    ]
  },
  {
    title: '13. SINAIS DE ALERTA',
    items: [
      { id: 'alert-orient', question: 'Orientada?', answer: 'Sim', checked: true },
    ]
  },
  {
    title: '14. PLANO DE PARTO',
    onlyForGestante: true,
    items: [
      { id: 'parto-tipo', question: 'Tipo de parto?', answer: 'Vaginal', checked: true, onlyForGestante: true },
    ]
  },
  {
    title: '15. ENCAMINHAMENTO',
    items: [
      { id: 'enc-alto', question: 'Pré-natal de alto risco?', answer: patient.clinicalData.highRisk || 'Não', checked: true },
    ]
  }
];

export const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Maria Rita',
    age: 30,
    gender: 'Feminino',
    cns: '123.4567.8901.2345',
    birthDate: '1996-04-01',
    motherName: 'Rita de Cássia',
    address: 'Rua das Flores, 123 - Centro',
    phone: '(11) 98888-7777',
    isGestante: true,
    clinicalData: {
      pa: '120x80',
      au: '26 cm',
      bcf: '145 bpm',
      ig: '27 semanas e 0 dias',
      dum: '20/09/2025',
      dpp: '27/06/2026',
      consultationDate: '01/04/2026',
      complaints: 'Consulta de pré-natal de rotina',
      physicalExam: 'Bom estado geral, corada, hidratada.',
      obstetricHistory: 'G1P0',
      medications: 'Ácido fólico',
      mentalHealth: 'Não',
      supportNetwork: 'Boa',
      highRisk: 'Não',
      menarcheAge: '12 anos',
      sexarcheAge: '18 anos',
      menstrualCycle: 'Regular',
      cycleDuration: '28 dias',
      flowDuration: '4 dias',
      contraceptiveUse: 'Não',
      previousContraceptive: 'Preservativo',
      istHistory: 'Nega',
      diet: 'Alimentação equilibrada',
      physicalActivity: 'Sim, caminhada leve 3x por semana',
      activityFrequency: 'Regular',
    },
    problems: ['Gestante saudável'],
    exams: [
      { name: 'VDRL', result: 'Não reagente', date: '15/10/2025', trimester: '1º Trimestre' },
      { name: 'HIV', result: 'Negativo', date: '15/10/2025', trimester: '1º Trimestre' },
      { name: 'VDRL', result: 'Não reagente', date: '15/02/2026', trimester: '2º Trimestre' },
      { name: 'HIV', result: 'Negativo', date: '15/02/2026', trimester: '2º Trimestre' }
    ],
    prescriptions: [
      { medication: 'Ácido Fólico', dosage: '5mg', schedule: '1x ao dia', date: '01/04/2026' }
    ],
    vaccines: [
      { name: 'dTpa', status: 'Em dia', date: '10/01/2026' },
      { name: 'Influenza', status: 'Em dia', date: '10/01/2026' },
    ],
    checklist: [],
    history: [
      { date: '15/10/2025', professional: 'Dr. Silva', type: 'Pré-natal', summary: 'Primeira consulta. Exames do 1º trimestre solicitados.' },
      { date: '15/02/2026', professional: 'Dr. Silva', type: 'Pré-natal', summary: 'Consulta de rotina. Exames normais.' }
    ]
  },
  {
    id: '2',
    name: 'Letícia Ariel',
    age: 24,
    gender: 'Feminino',
    cns: '987.6543.2109.8765',
    birthDate: '2002-08-20',
    motherName: 'Ariel Maria',
    address: 'Av. Brasil, 456 - Bairro Novo',
    phone: '(11) 97777-6666',
    isGestante: true,
    clinicalData: {
      pa: '110x70',
      au: '27 cm',
      bcf: '148 bpm',
      ig: '28 semanas e 3 dias',
      dum: '10/09/2025',
      dpp: '17/06/2026',
      consultationDate: '01/04/2026',
      complaints: 'Consulta de pré-natal. Diagnóstico de sífilis.',
      physicalExam: 'Bom estado geral. Sem lesões ativas.',
      obstetricHistory: 'G2P1A0',
      medications: 'Ferro + ácido fólico',
      mentalHealth: 'Ansiedade leve',
      supportNetwork: 'Parcial',
      highRisk: 'Sim',
      menarcheAge: '12 anos',
      sexarcheAge: '17 anos',
      menstrualCycle: 'Regular',
      cycleDuration: '28 dias',
      flowDuration: '5 dias',
      contraceptiveUse: 'Não (uso prévio de anticoncepcional oral)',
      previousContraceptive: 'Anticoncepcional oral',
      istHistory: 'Nega IST prévia (diagnóstico atual de sífilis na gestação)',
      diet: 'Alimentação parcialmente adequada',
      physicalActivity: 'Atividade leve ocasional',
      activityFrequency: 'Irregular',
    },
    problems: ['Gestante', 'Sífilis na gestação'],
    exams: [
      { name: 'VDRL', result: 'Não reagente', date: '05/10/2025', trimester: '1º Trimestre' },
      { name: 'HIV', result: 'Negativo', date: '05/10/2025', trimester: '1º Trimestre' },
      { name: 'VDRL', result: 'Reagente 1:16', date: '10/03/2026', trimester: '3º Trimestre', isAltered: true, previousResult: 'Não reagente' },
      { name: 'FTA-Abs', result: 'Positivo', date: '10/03/2026', trimester: '3º Trimestre', isAltered: true },
      { name: 'HIV', result: 'Negativo', date: '10/03/2026', trimester: '3º Trimestre' }
    ],
    prescriptions: [
      { medication: 'Penicilina benzatina', dosage: '2,4 milhões UI IM', schedule: 'Semanal por 3 semanas', date: '15/03/2026' },
      { medication: 'Sulfato Ferroso', dosage: '40mg', schedule: '1x ao dia', date: '01/04/2026' },
      { medication: 'Ácido Fólico', dosage: '5mg', schedule: '1x ao dia', date: '01/04/2026' }
    ],
    vaccines: [
      { name: 'dTpa', status: 'Pendente' },
      { name: 'Influenza', status: 'Em dia', date: '01/04/2026' }
    ],
    checklist: [],
    history: [
      { date: '05/10/2025', professional: 'Dra. Santos', type: 'Pré-natal', summary: 'Primeira consulta. Exames do 1º trimestre normais.' },
      { date: '10/03/2026', professional: 'Dra. Santos', type: 'Pré-natal', summary: 'Diagnóstico de sífilis (soroconversão no 3º trimestre). Iniciado tratamento.' }
    ]
  }
];

// Populate checklists
mockPatients.forEach(p => {
  p.checklist = generateChecklist(p);
});
