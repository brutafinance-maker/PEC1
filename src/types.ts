export type ChecklistItem = {
  id: string;
  question: string;
  answer: string;
  checked: boolean;
  required?: boolean;
  onlyForGestante?: boolean;
};

export type ChecklistSection = {
  title: string;
  items: ChecklistItem[];
  onlyForGestante?: boolean;
};

export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: 'Feminino' | 'Masculino';
  cns: string;
  birthDate: string;
  motherName: string;
  address: string;
  phone: string;
  isGestante?: boolean;
  clinicalData: {
    pa: string;
    weight?: string;
    height?: string;
    complaints?: string;
    physicalExam?: string;
    au?: string; // Altura Uterina
    bcf?: string; // Batimentos Cardiofetais
    ig?: string; // Idade Gestacional
    dum?: string;
    dpp?: string;
    consultationDate: string;
    obstetricHistory?: string;
    medications?: string;
    mentalHealth?: string;
    supportNetwork?: string;
    highRisk?: string;
    menarcheAge?: string;
    sexarcheAge?: string;
    menstrualCycle?: string;
    cycleDuration?: string;
    flowDuration?: string;
    contraceptiveUse?: string;
    previousContraceptive?: string;
    istHistory?: string;
    diet?: string;
    physicalActivity?: string;
    activityFrequency?: string;
  };
  problems: string[];
  exams: {
    name: string;
    result: string;
    date: string;
    trimester?: '1º Trimestre' | '2º Trimestre' | '3º Trimestre';
    isAltered?: boolean;
    previousResult?: string;
  }[];
  prescriptions: {
    medication: string;
    dosage: string;
    schedule: string;
    date: string;
  }[];
  vaccines: {
    name: string;
    status: 'Em dia' | 'Pendente' | 'Atrasada';
    date?: string;
  }[];
  checklist: ChecklistSection[];
  history: {
    date: string;
    professional: string;
    type: string;
    summary: string;
  }[];
};
