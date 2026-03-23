import React, { useState, useMemo } from 'react';
import { 
  Users, 
  ClipboardList, 
  Stethoscope, 
  AlertCircle, 
  FileText, 
  Pill, 
  Syringe, 
  History, 
  Home,
  Search,
  CheckCircle2,
  User,
  Calendar,
  MapPin,
  Clock,
  LogOut,
  Edit,
  Save,
  Check,
  CheckCircle,
  AlertTriangle,
  ChevronRight,
  ClipboardCheck,
  Info,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { mockPatients } from './data';
import { Patient } from './types';

const EXAM_EXPLANATIONS: Record<string, { technical: string; patient: string; conduct: string[] }> = {
  'VDRL': {
    technical: 'Exame de sangue que detecta anticorpos produzidos pelo organismo contra a sífilis. Método não treponêmico.',
    patient: 'Esse exame é feito com uma coleta de sangue e serve para ver se o seu corpo teve contato com a sífilis.',
    conduct: [
      'Iniciar tratamento com penicilina se reagente',
      'Tratar o parceiro sexual',
      'Repetir exame mensalmente para controle de cura',
      'Acompanhar no pré-natal de alto risco'
    ]
  },
  'FTA-Abs': {
    technical: 'Exame de sangue que detecta anticorpos específicos contra a bactéria da sífilis. Método confirmatório (treponêmico).',
    patient: 'Esse exame confirma se a infecção por sífilis realmente está presente. No seu caso, ele confirmou o diagnóstico.',
    conduct: [
      'Confirmar diagnóstico de sífilis',
      'Seguir protocolo de tratamento com Penicilina Benzatina',
      'Notificação compulsória'
    ]
  },
  'HIV': {
    technical: 'Teste rápido ou sorologia para detecção de anticorpos contra o vírus da imunodeficiência humana.',
    patient: 'Exame para verificar a presença do vírus HIV. É fundamental no pré-natal para prevenir a transmissão para o bebê.',
    conduct: [
      'Se positivo, iniciar protocolo de profilaxia da transmissão vertical',
      'Encaminhamento para serviço especializado (SAE)',
      'Aconselhamento pós-teste'
    ]
  }
};

export default function App() {
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [isAttending, setIsAttending] = useState(false);
  const [activeTab, setActiveTab] = useState('Início');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExam, setSelectedExam] = useState<Patient['exams'][0] | null>(null);

  const selectedPatient = useMemo(() => 
    patients.find(p => p.id === selectedPatientId) || null
  , [patients, selectedPatientId]);

  const filteredPatients = useMemo(() => 
    patients.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.cns.includes(searchTerm))
  , [patients, searchTerm]);

  const handleStartAttendance = (id: string) => {
    setSelectedPatientId(id);
    setIsAttending(true);
    setActiveTab('Anamnese (Checklist Inteligente)');
  };

  const handleFinishAttendance = () => {
    setIsAttending(false);
    setActiveTab('Início');
  };

  const toggleChecklistItem = (itemId: string) => {
    if (!selectedPatient) return;

    setPatients(prevPatients => prevPatients.map(p => {
      if (p.id === selectedPatient.id) {
        return {
          ...p,
          checklist: p.checklist.map(section => ({
            ...section,
            items: section.items.map(item => 
              item.id === itemId ? { ...item, checked: !item.checked } : item
            )
          }))
        };
      }
      return p;
    }));
  };

  const calculateProgress = (patient: Patient) => {
    const allItems = patient.checklist.flatMap(s => s.items);
    const checkedItems = allItems.filter(i => i.checked);
    if (allItems.length === 0) return 0;
    return Math.round((checkedItems.length / allItems.length) * 100);
  };

  const tabs = [
    { id: 'Início', icon: Home },
    { id: 'Cadastro do Cidadão', icon: Users },
    { id: 'Atendimento Individual', icon: Stethoscope },
    { id: 'Problemas e Condições', icon: AlertCircle },
    { id: 'Exames', icon: FileText },
    { id: 'Prescrições', icon: Pill },
    { id: 'Vacinação', icon: Syringe },
    { id: 'Anamnese (Checklist Inteligente)', icon: ClipboardList },
    { id: 'Histórico', icon: History },
  ];

  const renderContent = () => {
    if (activeTab === 'Início') {
      return (
        <div className="p-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200 bg-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4">
              <h2 className="font-bold text-gray-700 flex items-center gap-2">
                <Users size={20} className="text-[#004b82]" />
                Lista de Pacientes para Atendimento
              </h2>
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Buscar por nome ou CNS..." 
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#004b82] w-full"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 uppercase text-[10px] tracking-wider">
                    <th className="px-6 py-3 font-bold">Paciente</th>
                    <th className="px-6 py-3 font-bold">CNS</th>
                    <th className="px-6 py-3 font-bold">Idade / Sexo</th>
                    <th className="px-6 py-3 font-bold">Status</th>
                    <th className="px-6 py-3 font-bold text-right">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredPatients.map(patient => (
                    <tr key={patient.id} className="hover:bg-blue-50/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="font-bold text-gray-900 group-hover:text-[#004b82]">{patient.name}</div>
                        {patient.isGestante && (
                          <span className="inline-flex items-center gap-1 mt-1 text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-bold uppercase">
                            <AlertTriangle size={10} /> Gestante
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-gray-600 font-mono">{patient.cns}</td>
                      <td className="px-6 py-4 text-gray-600">{patient.age} anos / {patient.gender}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${selectedPatientId === patient.id && isAttending ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                          {selectedPatientId === patient.id && isAttending ? 'Em atendimento' : 'Aguardando'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => handleStartAttendance(patient.id)}
                          className="bg-[#004b82] text-white px-4 py-2 rounded text-xs font-bold hover:bg-[#003a66] transition-all shadow-sm flex items-center gap-2 ml-auto"
                        >
                          Iniciar atendimento <ChevronRight size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredPatients.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-gray-400 italic">
                        Nenhum paciente encontrado com os termos da busca.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    if (!selectedPatient) {
      return (
        <div className="flex flex-col items-center justify-center h-96 text-gray-400">
          <div className="bg-gray-100 p-6 rounded-full mb-4">
            <Users size={64} className="opacity-20" />
          </div>
          <p className="font-medium">Selecione um paciente no Início para visualizar esta aba.</p>
          <button 
            onClick={() => setActiveTab('Início')}
            className="mt-4 text-[#004b82] font-bold hover:underline flex items-center gap-1"
          >
            Voltar para a lista <ChevronRight size={16} />
          </button>
        </div>
      );
    }

    switch (activeTab) {
      case 'Cadastro do Cidadão':
        return (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-bold text-[#004b82] border-b pb-2 mb-4 flex items-center gap-2">
                <User size={18} /> Dados Pessoais
              </h3>
              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-3"><span className="text-gray-500 font-medium">Nome Completo:</span> <span className="col-span-2 font-bold text-gray-800">{selectedPatient.name}</span></div>
                <div className="grid grid-cols-3"><span className="text-gray-500 font-medium">CNS:</span> <span className="col-span-2 font-mono text-[#004b82] font-bold">{selectedPatient.cns}</span></div>
                <div className="grid grid-cols-3"><span className="text-gray-500 font-medium">Data de Nasc.:</span> <span className="col-span-2">{selectedPatient.birthDate}</span></div>
                <div className="grid grid-cols-3"><span className="text-gray-500 font-medium">Sexo:</span> <span className="col-span-2">{selectedPatient.gender}</span></div>
                <div className="grid grid-cols-3"><span className="text-gray-500 font-medium">Nome da Mãe:</span> <span className="col-span-2">{selectedPatient.motherName}</span></div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-bold text-[#004b82] border-b pb-2 mb-4 flex items-center gap-2">
                <MapPin size={18} /> Contato e Endereço
              </h3>
              <div className="space-y-4 text-sm">
                <div className="grid grid-cols-3"><span className="text-gray-500 font-medium">Telefone:</span> <span className="col-span-2">{selectedPatient.phone}</span></div>
                <div className="grid grid-cols-3"><span className="text-gray-500 font-medium">Endereço:</span> <span className="col-span-2">{selectedPatient.address}</span></div>
              </div>
              <div className="mt-12 flex justify-end">
                <button className="flex items-center gap-2 text-sm text-[#004b82] font-bold hover:bg-blue-50 px-3 py-2 rounded transition-colors">
                  <Edit size={16} /> Editar Cadastro
                </button>
              </div>
            </div>
          </div>
        );

      case 'Atendimento Individual':
        return (
          <div className="p-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex justify-between items-center border-b pb-2 mb-6">
                <h3 className="font-bold text-[#004b82] flex items-center gap-2">
                  <Stethoscope size={20} /> Registro de Atendimento Individual
                </h3>
                <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded text-gray-500 uppercase">SOAP / Evolução</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Data do Atendimento</label>
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded text-sm font-medium flex items-center gap-2">
                    <Calendar size={14} className="text-gray-400" />
                    {selectedPatient.clinicalData.consultationDate}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Profissional Responsável</label>
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded text-sm font-medium flex items-center gap-2">
                    <User size={14} className="text-gray-400" />
                    Prof. Dr. Simulação
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Tipo de Atendimento</label>
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded text-sm font-medium">
                    Consulta Agendada (UBS)
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-2">Motivo da Consulta / Queixa Principal</label>
                  <textarea 
                    className="w-full p-4 border border-gray-300 rounded-md text-sm h-32 focus:ring-2 focus:ring-[#004b82] focus:border-transparent focus:outline-none shadow-inner"
                    defaultValue={selectedPatient.clinicalData.complaints}
                    placeholder="Descreva o motivo do atendimento..."
                  ></textarea>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-2">Sinais Vitais</label>
                    <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-md grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-[10px] text-gray-500 uppercase block">Pressão Arterial</span>
                        <span className="font-bold text-[#004b82]">{selectedPatient.clinicalData.pa} mmHg</span>
                      </div>
                      {selectedPatient.isGestante && (
                        <>
                          <div>
                            <span className="text-[10px] text-gray-500 uppercase block">Altura Uterina</span>
                            <span className="font-bold text-[#004b82]">{selectedPatient.clinicalData.au}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-500 uppercase block">BCF</span>
                            <span className="font-bold text-[#004b82]">{selectedPatient.clinicalData.bcf}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-500 uppercase block">IG (DUM)</span>
                            <span className="font-bold text-[#004b82]">{selectedPatient.clinicalData.ig}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-2">Observações do Exame Físico</label>
                    <textarea 
                      className="w-full p-4 border border-gray-300 rounded-md text-sm h-24 focus:ring-2 focus:ring-[#004b82] focus:border-transparent focus:outline-none shadow-inner"
                      placeholder="Resultados do exame físico..."
                      defaultValue={selectedPatient.clinicalData.physicalExam || "Sem alterações significativas."}
                    ></textarea>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t flex justify-end gap-3">
                <button className="px-6 py-2 border border-gray-300 rounded font-bold text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                  Cancelar
                </button>
                <button className="bg-[#004b82] text-white px-8 py-2 rounded font-bold text-sm flex items-center gap-2 shadow-sm hover:bg-[#003a66] transition-all">
                  <Save size={18} /> Salvar e Finalizar Atendimento
                </button>
              </div>
            </div>
          </div>
        );

      case 'Problemas e Condições':
        return (
          <div className="p-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-bold text-[#004b82] border-b pb-2 mb-6 flex items-center gap-2">
                <AlertCircle size={20} /> Problemas e Condições Ativas
              </h3>
              
              <div className="grid grid-cols-1 gap-4">
                {selectedPatient.problems.length > 0 ? (
                  selectedPatient.problems.map((problem, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-red-50 text-red-700 rounded-lg border border-red-100 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="bg-red-100 p-2 rounded-full">
                          <AlertTriangle size={18} />
                        </div>
                        <div>
                          <span className="font-bold block">{problem}</span>
                          <span className="text-[10px] uppercase font-medium opacity-70">
                            Diagnóstico confirmado • {problem.toLowerCase().includes('sífilis') ? 'CID-10: A53.9' : 'CID-10: Z32.1'}
                          </span>
                        </div>
                      </div>
                      <button className="text-xs font-bold hover:underline">Ver detalhes</button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                    <CheckCircle2 size={48} className="mx-auto mb-3 text-green-500 opacity-30" />
                    <p className="text-gray-500 text-sm font-medium">Nenhum problema ou condição crônica registrada para este cidadão.</p>
                  </div>
                )}
              </div>

              <div className="mt-8 flex justify-center">
                <button className="text-[#004b82] text-sm font-bold border-2 border-[#004b82] px-6 py-2.5 rounded-md hover:bg-blue-50 transition-all flex items-center gap-2">
                  + Adicionar Novo Problema ou Condição
                </button>
              </div>
            </div>
          </div>
        );

      case 'Anamnese (Checklist Inteligente)':
        const progress = calculateProgress(selectedPatient);
        return (
          <div className="p-6">
            <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden mb-8">
              <div className="p-5 bg-[#004b82] text-white flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <ClipboardCheck size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Anamnese Estruturada (Protocolo UBS)</h3>
                    <p className="text-xs text-white/70">Checklist inteligente para garantia de qualidade no atendimento</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 w-full md:w-auto">
                  <div className="flex justify-between w-full text-[10px] font-bold uppercase tracking-wider mb-1">
                    <span>Conclusão do Protocolo</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full md:w-64 h-2.5 bg-white/20 rounded-full overflow-hidden shadow-inner">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className={`h-full transition-all duration-700 ${progress === 100 ? 'bg-green-400' : 'bg-blue-300'}`}
                    ></motion.div>
                  </div>
                </div>
              </div>
              
              <div className="p-6 space-y-10 max-w-5xl mx-auto">
                {selectedPatient.checklist.map((section, sIdx) => {
                  if (section.onlyForGestante && !selectedPatient.isGestante) return null;
                  
                  return (
                    <div key={sIdx} className="space-y-5">
                      <div className="flex items-center gap-3 border-b border-gray-100 pb-2">
                        <span className="bg-blue-50 text-[#004b82] w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border border-blue-100">
                          {sIdx + 1}
                        </span>
                        <h4 className="font-bold text-gray-800 text-sm uppercase tracking-widest">
                          {section.title}
                        </h4>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {section.items.map((item) => {
                          if (item.onlyForGestante && !selectedPatient.isGestante) return null;
                          
                          return (
                            <div 
                              key={item.id} 
                              onClick={() => toggleChecklistItem(item.id)}
                              className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-all duration-200 group ${
                                item.checked 
                                ? 'bg-blue-50/40 border-blue-200' 
                                : 'bg-white border-gray-200 hover:border-blue-300'
                              }`}
                            >
                              <div className="flex-1 min-w-0 pr-4">
                                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                                  Pergunta: <span className="text-gray-700 normal-case">{item.question}</span>
                                </div>
                                <div className="text-sm font-bold text-[#004b82]">
                                  Resposta: <span className="text-gray-900">{item.answer}</span>
                                </div>
                              </div>
                              <div className={`w-8 h-8 rounded-md border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                                item.checked 
                                ? 'bg-[#004b82] border-[#004b82] text-white' 
                                : 'bg-white border-gray-300 text-transparent'
                              }`}>
                                <Check size={20} strokeWidth={4} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-8 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2 text-xs text-gray-500 italic">
                  <AlertCircle size={14} className="text-blue-400" />
                  <span>Os dados preenchidos são baseados no histórico e cadastro do cidadão. Revise antes de finalizar.</span>
                </div>
                <button 
                  onClick={handleFinishAttendance}
                  disabled={progress < 100}
                  className={`px-10 py-3 rounded-lg font-bold shadow-lg transition-all flex items-center gap-3 ${
                    progress === 100 
                    ? 'bg-green-600 text-white hover:bg-green-700 hover:-translate-y-0.5 active:translate-y-0' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <CheckCircle size={22} /> Finalizar e Registrar Anamnese
                </button>
              </div>
            </div>
          </div>
        );

      case 'Exames':
        const examsByTrimester = selectedPatient.exams.reduce((acc, exam) => {
          const trimester = exam.trimester || 'Outros';
          if (!acc[trimester]) acc[trimester] = [];
          acc[trimester].push(exam);
          return acc;
        }, {} as Record<string, typeof selectedPatient.exams>);

        const trimestersOrder = ['1º Trimestre', '2º Trimestre', '3º Trimestre', 'Outros'];

        return (
          <div className="p-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex justify-between items-center border-b pb-2 mb-6">
                <h3 className="font-bold text-[#004b82] flex items-center gap-2">
                  <FileText size={20} /> Evolução de Exames Laboratoriais
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded uppercase">Linha do Tempo</span>
                </div>
              </div>
              
              <div className="space-y-8">
                {trimestersOrder.map(trimester => {
                  const trimesterExams = examsByTrimester[trimester];
                  if (!trimesterExams || trimesterExams.length === 0) return null;

                  return (
                    <div key={trimester} className="relative">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="bg-[#004b82] text-white p-1.5 rounded-md shadow-sm">
                          <Calendar size={16} />
                        </div>
                        <h4 className="font-black text-gray-700 uppercase tracking-widest text-xs">
                          {trimester} {trimester === '3º Trimestre' && <span className="text-[10px] text-blue-500 font-bold ml-2">(CONSULTA ATUAL)</span>}
                        </h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-2 border-l-2 border-gray-100 pl-6 pb-4">
                        {trimesterExams.map((exam, i) => (
                          <div key={i} className={`flex flex-col p-4 rounded-xl border transition-all ${
                            exam.isAltered 
                            ? 'bg-red-50 border-red-200 shadow-sm' 
                            : 'bg-gray-50 border-gray-200 hover:bg-white hover:shadow-md'
                          }`}>
                            <div className="flex justify-between items-start mb-3">
                              <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${exam.isAltered ? 'bg-red-100 text-red-600' : 'bg-white text-gray-400 border border-gray-100'}`}>
                                  <FileText size={18} />
                                </div>
                                <div>
                                  <div className="font-bold text-gray-800">{exam.name}</div>
                                  <div className="text-[10px] text-gray-500 flex items-center gap-1">
                                    <Clock size={10} /> {exam.date}
                                  </div>
                                </div>
                              </div>
                              <div className={`text-xs font-black px-3 py-1 rounded-full border shadow-sm ${
                                exam.result.toLowerCase().includes('reagente') || exam.result.toLowerCase().includes('positivo') 
                                ? 'bg-red-600 text-white border-red-700' 
                                : 'bg-green-100 text-green-700 border-green-200'
                              }`}>
                                {exam.result}
                              </div>
                            </div>

                            {exam.isAltered && (
                              <div className="mb-3 flex items-center gap-2 bg-red-100/50 p-2 rounded text-[10px] font-bold text-red-700 border border-red-200">
                                <AlertTriangle size={12} />
                                <span>RESULTADO ALTERADO EM RELAÇÃO AO EXAME ANTERIOR</span>
                                {exam.previousResult && (
                                  <span className="ml-auto opacity-70">Anterior: {exam.previousResult}</span>
                                )}
                              </div>
                            )}

                            <div className="mt-auto pt-3 border-t border-gray-200/50 flex justify-end">
                              <button 
                                onClick={() => setSelectedExam(exam)}
                                className="flex items-center gap-1.5 text-[10px] font-bold text-[#004b82] hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors uppercase tracking-wider"
                              >
                                <Info size={14} /> Ver explicação didática
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="mt-12 pt-6 border-t flex justify-between items-center">
                <div className="flex items-center gap-2 text-xs text-gray-400 italic">
                  <AlertCircle size={14} className="text-blue-400" />
                  <span>A evolução dos exames permite identificar soroconversões e monitorar o tratamento.</span>
                </div>
                <button className="bg-[#004b82] text-white px-6 py-2.5 rounded-lg font-bold text-sm shadow-md hover:bg-[#003a66] transition-all flex items-center gap-2">
                  + Solicitar Novo Exame
                </button>
              </div>
            </div>

            {/* Exam Explanation Modal */}
            <AnimatePresence>
              {selectedExam && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden border border-white/20"
                  >
                    <div className={`p-6 text-white flex justify-between items-center ${
                      selectedExam.isAltered ? 'bg-red-600' : 'bg-[#004b82]'
                    }`}>
                      <div className="flex items-center gap-3">
                        <div className="bg-white/20 p-2 rounded-xl">
                          <FileText size={24} />
                        </div>
                        <div>
                          <h3 className="font-black text-xl tracking-tight uppercase">Explicação: {selectedExam.name}</h3>
                          <p className="text-xs text-white/70 font-bold uppercase tracking-widest">Interpretação Clínica e Didática</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => setSelectedExam(null)}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors"
                      >
                        <X size={24} />
                      </button>
                    </div>

                    <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto">
                      {/* Block 1: Technical */}
                      <section className="space-y-3">
                        <div className="flex items-center gap-2 text-[#004b82] font-black text-xs uppercase tracking-widest">
                          <Stethoscope size={16} /> 1. Como o exame é feito
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-sm text-gray-700 leading-relaxed">
                          {EXAM_EXPLANATIONS[selectedExam.name]?.technical || 'Informação técnica não disponível para este exame.'}
                        </div>
                      </section>

                      {/* Block 2: Patient Explanation */}
                      <section className="space-y-3">
                        <div className="flex items-center gap-2 text-[#004b82] font-black text-xs uppercase tracking-widest">
                          <User size={16} /> 2. Explicação para o Paciente
                        </div>
                        <div className="bg-blue-50 p-5 rounded-xl border border-blue-100 shadow-inner">
                          <p className="text-lg font-medium text-blue-900 leading-snug italic">
                            "{selectedExam.isAltered && selectedExam.name === 'VDRL' 
                              ? `${EXAM_EXPLANATIONS['VDRL'].patient} No seu caso, o resultado deu positivo, o que indica que você pode estar com a infecção.`
                              : selectedExam.isAltered && selectedExam.name === 'FTA-Abs'
                              ? EXAM_EXPLANATIONS['FTA-Abs'].patient
                              : !selectedExam.isAltered
                              ? `Este exame serve para monitorar sua saúde e a do bebê. No momento, o resultado de ${selectedExam.name} está dentro da normalidade.`
                              : EXAM_EXPLANATIONS[selectedExam.name]?.patient || 'O resultado deste exame requer avaliação médica detalhada.'
                            }"
                          </p>
                        </div>
                      </section>

                      {/* Block 3: Conduct */}
                      <section className="space-y-3">
                        <div className="flex items-center gap-2 text-[#004b82] font-black text-xs uppercase tracking-widest">
                          <ClipboardList size={16} /> 3. Conduta / Próximos Passos
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                          {(selectedExam.isAltered ? EXAM_EXPLANATIONS[selectedExam.name]?.conduct : ['Manter acompanhamento de pré-natal de rotina', 'Repetir exames conforme protocolo do Ministério da Saúde'])?.map((step, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 bg-white border border-gray-100 rounded-lg shadow-sm">
                              <div className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-white ${selectedExam.isAltered ? 'bg-red-500' : 'bg-green-500'}`}>
                                <Check size={12} strokeWidth={4} />
                              </div>
                              <span className="text-sm font-bold text-gray-700">{step}</span>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>

                    <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
                      <button 
                        onClick={() => setSelectedExam(null)}
                        className="bg-[#004b82] text-white px-8 py-2.5 rounded-xl font-black text-sm shadow-lg hover:bg-[#003a66] transition-all"
                      >
                        Entendido
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
        );

      case 'Prescrições':
        return (
          <div className="p-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-bold text-[#004b82] border-b pb-2 mb-6 flex items-center gap-2">
                <Pill size={20} /> Prescrições Ativas e Medicamentos em Uso
              </h3>
              
              {selectedPatient.prescriptions.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedPatient.prescriptions.map((p, i) => (
                    <div key={i} className="p-5 border border-blue-100 bg-blue-50/20 rounded-xl shadow-sm hover:shadow-md transition-all">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-2">
                          <div className="bg-[#004b82] p-1.5 rounded text-white shadow-sm">
                            <Pill size={16} />
                          </div>
                          <div className="font-bold text-[#004b82] text-lg">{p.medication}</div>
                        </div>
                        <div className="text-[10px] bg-white px-2 py-1 rounded border border-blue-200 text-blue-600 font-bold uppercase shadow-sm">
                          {p.date}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <span className="font-bold text-gray-400 text-[10px] uppercase w-16">Dosagem:</span>
                          <span className="font-medium">{p.dosage}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <span className="font-bold text-gray-400 text-[10px] uppercase w-16">Horário:</span>
                          <span className="font-medium">{p.schedule}</span>
                        </div>
                      </div>
                      <div className="mt-4 pt-3 border-t border-blue-100 flex justify-end">
                        <button className="text-[10px] font-bold text-blue-600 hover:underline uppercase tracking-wider">Imprimir Receita</button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                  <Pill size={48} className="mx-auto mb-3 text-gray-300 opacity-30" />
                  <p className="text-gray-500 text-sm italic">Nenhuma prescrição ativa registrada no momento.</p>
                </div>
              )}
              
              <div className="mt-8 flex justify-center">
                <button className="bg-[#004b82] text-white px-8 py-3 rounded-lg font-bold text-sm shadow-md hover:bg-[#003a66] transition-all flex items-center gap-2">
                  + Emitir Nova Prescrição Médica
                </button>
              </div>
            </div>
          </div>
        );

      case 'Vacinação':
        return (
          <div className="p-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-bold text-[#004b82] border-b pb-2 mb-6 flex items-center gap-2">
                <Syringe size={20} /> Calendário Nacional de Vacinação
              </h3>
              
              <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100 mb-6 flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                  <AlertCircle size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-blue-800">Atenção ao Calendário do Adulto e Gestante</p>
                  <p className="text-xs text-blue-600">Certifique-se de que todas as vacinas obrigatórias para a condição atual do paciente foram aplicadas.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {selectedPatient.vaccines.map((v, i) => (
                  <div key={i} className="flex justify-between items-center p-4 bg-white border border-gray-100 rounded-lg hover:border-blue-200 hover:bg-gray-50/50 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-full ${v.status === 'Em dia' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                        <Syringe size={18} />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-gray-800">{v.name}</div>
                        {v.date ? (
                          <div className="text-[10px] text-gray-500 flex items-center gap-1">
                            <Calendar size={10} /> Última dose: {v.date}
                          </div>
                        ) : (
                          <div className="text-[10px] text-red-400 font-bold uppercase">Dose pendente</div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-[10px] font-bold uppercase px-3 py-1 rounded-full border ${
                        v.status.toLowerCase() === 'em dia' 
                        ? 'bg-green-50 text-green-700 border-green-200' : 
                        v.status.toLowerCase() === 'pendente' 
                        ? 'bg-yellow-50 text-yellow-700 border-yellow-200' 
                        : 'bg-red-50 text-red-700 border-red-200'
                      }`}>
                        {v.status}
                      </span>
                      <button className="text-gray-300 hover:text-[#004b82] transition-colors">
                        <Edit size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t flex justify-end">
                <button className="bg-[#004b82] text-white px-6 py-2 rounded font-bold text-sm shadow-sm hover:bg-[#003a66] transition-all">
                  Registrar Nova Aplicação
                </button>
              </div>
            </div>
          </div>
        );

      case 'Histórico':
        return (
          <div className="p-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-bold text-[#004b82] border-b pb-2 mb-8 flex items-center gap-2">
                <History size={20} /> Histórico Cronológico de Atendimentos
              </h3>
              
              <div className="relative border-l-2 border-blue-100 ml-6 pl-10 space-y-10 py-2">
                {selectedPatient.history.map((h, i) => (
                  <div key={i} className="relative group">
                    <div className="absolute -left-[51px] top-0 w-6 h-6 rounded-full bg-white border-4 border-[#004b82] shadow-sm z-10 group-hover:scale-125 transition-transform"></div>
                    <div className="absolute -left-[51px] top-0 w-6 h-6 rounded-full bg-[#004b82] animate-ping opacity-20"></div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                      <div className="text-xs font-bold text-[#004b82] flex items-center gap-2">
                        <Calendar size={12} /> {h.date} • <User size={12} /> {h.professional}
                      </div>
                      <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded uppercase mt-1 sm:mt-0">
                        {h.type}
                      </span>
                    </div>
                    
                    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm group-hover:shadow-md transition-all group-hover:border-blue-200">
                      <div className="font-bold text-gray-800 mb-2 flex items-center justify-between">
                        Resumo do Atendimento
                        <button className="text-[10px] text-blue-600 hover:underline">Ver Prontuário Completo</button>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed italic">"{h.summary}"</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 text-center">
                <p className="text-xs text-gray-400">Fim do histórico visível. Para registros anteriores, acesse o arquivo morto.</p>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="p-12 text-center">
            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock size={40} className="text-gray-300" />
            </div>
            <h3 className="font-bold text-gray-500">Módulo em Desenvolvimento</h3>
            <p className="text-sm text-gray-400 mt-2">Esta funcionalidade estará disponível em breve na simulação.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#f4f7f9] font-sans text-gray-900 overflow-hidden">
      {/* Top Navigation Bar */}
      <nav className="bg-[#004b82] text-white shadow-lg z-30 flex-shrink-0">
        <div className="px-6 h-16 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="bg-white p-1.5 rounded-lg shadow-inner">
              <Stethoscope className="text-[#004b82] w-6 h-6" />
            </div>
            <div>
              <span className="font-black text-xl tracking-tighter block leading-none">PEC SIMULADOR</span>
              <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-white/60">Ambiente Educacional UBS</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-right hidden md:block">
              <p className="text-xs font-black text-white leading-none">Prof. Dr. Simulação</p>
              <p className="text-[9px] text-white/60 uppercase font-bold mt-1">Médico de Família e Comunidade</p>
            </div>
            <div className="h-10 w-px bg-white/10"></div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shadow-inner hover:bg-white/20 transition-colors cursor-pointer">
                <User className="w-6 h-6" />
              </div>
              <button className="p-2 hover:bg-red-500/20 rounded-lg text-white/70 hover:text-red-300 transition-all" title="Sair do Sistema">
                <LogOut className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Tabs Menu */}
        <div className="px-4 flex items-center overflow-x-auto scrollbar-hide bg-[#005ba1] shadow-inner">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-4 transition-all relative whitespace-nowrap text-xs font-bold uppercase tracking-wider group ${
                activeTab === tab.id 
                ? 'bg-white/10 text-white' 
                : 'text-white/60 hover:bg-white/5 hover:text-white'
              }`}
            >
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-white"
                ></motion.div>
              )}
              <tab.icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${activeTab === tab.id ? 'text-white' : 'text-white/40'}`} />
              <span>{tab.id}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Patient Info Header (Only if patient selected) */}
        <header className="bg-white h-20 border-b border-gray-200 flex items-center justify-between px-8 shadow-sm z-20 flex-shrink-0">
          <div className="flex items-center gap-6">
            {selectedPatient ? (
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg shadow-sm border-2 ${
                    selectedPatient.gender === 'Feminino' 
                    ? 'bg-pink-50 text-pink-600 border-pink-100' 
                    : 'bg-blue-50 text-blue-600 border-blue-100'
                  }`}>
                    {selectedPatient.name.charAt(0)}
                  </div>
                  <div>
                    <h1 className="font-black text-xl text-gray-800 leading-none tracking-tight">{selectedPatient.name}</h1>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded uppercase">{selectedPatient.gender}</span>
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded uppercase">{selectedPatient.age} ANOS</span>
                      <span className="text-[10px] font-bold bg-blue-50 text-[#004b82] px-2 py-0.5 rounded font-mono">CNS: {selectedPatient.cns}</span>
                    </div>
                  </div>
                </div>

                <div className="h-10 w-px bg-gray-200 hidden lg:block"></div>

                <div className="hidden lg:flex gap-8">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1">Nascimento</span>
                    <div className="flex items-center gap-2 text-sm font-bold text-gray-600">
                      <Calendar size={14} className="text-gray-300" />
                      {selectedPatient.birthDate}
                    </div>
                  </div>
                  {selectedPatient.isGestante && (
                    <div className="flex flex-col">
                      <span className="text-[9px] font-bold text-blue-400 uppercase tracking-widest mb-1">Status Gestacional</span>
                      <div className="flex items-center gap-2 text-sm font-black text-blue-700 bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">
                        <AlertTriangle size={14} />
                        IG: {selectedPatient.clinicalData.ig}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="bg-gray-100 p-2 rounded-lg">
                  <Home size={20} className="text-gray-400" />
                </div>
                <h1 className="font-black text-xl text-gray-800 tracking-tight uppercase">Painel de Atendimento UBS</h1>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            {isAttending && (
              <div className="flex items-center gap-3 bg-green-50 text-green-700 px-4 py-2 rounded-xl border border-green-100 shadow-sm">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest">Atendimento Ativo</span>
              </div>
            )}
            
            {isAttending && (
              <button 
                onClick={handleFinishAttendance}
                className="bg-white text-red-600 px-5 py-2 rounded-xl border-2 border-red-100 text-xs font-black uppercase tracking-wider hover:bg-red-50 hover:border-red-200 transition-all shadow-sm"
              >
                Finalizar
              </button>
            )}
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-[#f4f7f9] custom-scrollbar">
          <div className="max-w-7xl mx-auto pb-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab + (selectedPatientId || '')}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 px-8 py-3 text-[9px] text-gray-400 flex justify-between items-center flex-shrink-0 z-30">
          <div className="flex items-center gap-4">
            <span className="font-bold text-gray-500">PEC - PRONTUÁRIO ELETRÔNICO DO CIDADÃO</span>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span>VERSÃO SIMULAÇÃO ACADÊMICA 2.0</span>
          </div>
          <div className="flex items-center gap-6 font-bold">
            <div className="flex items-center gap-1.5">
              <MapPin size={10} /> UBS VILA SAÚDE - DISTRITO SANITÁRIO LESTE
            </div>
            <div className="flex items-center gap-1.5 text-[#004b82]">
              <Clock size={10} /> {new Date().toLocaleDateString('pt-BR')} {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </footer>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f4f7f9; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
      `}} />
    </div>
  );
}
