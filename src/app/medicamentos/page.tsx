'use client';

import { useState } from 'react';
import { Search, Pill, AlertCircle, Info, Clock, Droplet } from 'lucide-react';

interface MedicamentoInfo {
  nome: string;
  principioAtivo: string;
  dosagem: string;
  indicacao: string;
  contraindicacoes: string;
  efeitosColaterais: string;
  posologia: string;
  categoria: string;
}

export default function MedicamentosPage() {
  const [busca, setBusca] = useState('');
  const [medicamento, setMedicamento] = useState<MedicamentoInfo | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  // Base de dados de medicamentos (em produção, isso viria de uma API ou banco de dados)
  const baseMedicamentos: Record<string, MedicamentoInfo> = {
    'paracetamol': {
      nome: 'Paracetamol',
      principioAtivo: 'Paracetamol',
      dosagem: '500mg a 1000mg',
      indicacao: 'Analgésico e antitérmico indicado para dor leve a moderada e febre',
      contraindicacoes: 'Hipersensibilidade ao paracetamol, insuficiência hepática grave',
      efeitosColaterais: 'Raros: reações alérgicas, alterações hepáticas em doses elevadas',
      posologia: 'Adultos: 500mg a 1000mg a cada 6-8 horas. Máximo: 4g/dia',
      categoria: 'Analgésico/Antitérmico'
    },
    'dipirona': {
      nome: 'Dipirona',
      principioAtivo: 'Dipirona Sódica (Metamizol)',
      dosagem: '500mg a 1000mg',
      indicacao: 'Analgésico e antitérmico para dor e febre',
      contraindicacoes: 'Hipersensibilidade, porfiria aguda, deficiência de G6PD',
      efeitosColaterais: 'Reações alérgicas, agranulocitose (raro), hipotensão',
      posologia: 'Adultos: 500mg a 1000mg a cada 6-8 horas. Máximo: 4g/dia',
      categoria: 'Analgésico/Antitérmico'
    },
    'ibuprofeno': {
      nome: 'Ibuprofeno',
      principioAtivo: 'Ibuprofeno',
      dosagem: '200mg a 600mg',
      indicacao: 'Anti-inflamatório, analgésico e antitérmico para dor, inflamação e febre',
      contraindicacoes: 'Úlcera péptica ativa, insuficiência cardíaca grave, terceiro trimestre de gestação',
      efeitosColaterais: 'Desconforto gástrico, náuseas, úlceras, sangramento gastrointestinal',
      posologia: 'Adultos: 200mg a 600mg a cada 6-8 horas. Máximo: 2400mg/dia',
      categoria: 'Anti-inflamatório não esteroidal (AINE)'
    },
    'amoxicilina': {
      nome: 'Amoxicilina',
      principioAtivo: 'Amoxicilina',
      dosagem: '500mg a 875mg',
      indicacao: 'Antibiótico para infecções bacterianas respiratórias, urinárias, de pele e outras',
      contraindicacoes: 'Hipersensibilidade a penicilinas, mononucleose infecciosa',
      efeitosColaterais: 'Diarreia, náuseas, erupções cutâneas, reações alérgicas',
      posologia: 'Adultos: 500mg a cada 8 horas ou 875mg a cada 12 horas por 7-10 dias',
      categoria: 'Antibiótico (Penicilina)'
    },
    'omeprazol': {
      nome: 'Omeprazol',
      principioAtivo: 'Omeprazol',
      dosagem: '20mg a 40mg',
      indicacao: 'Inibidor da bomba de prótons para úlceras, refluxo gastroesofágico e gastrite',
      contraindicacoes: 'Hipersensibilidade ao omeprazol ou outros inibidores da bomba de prótons',
      efeitosColaterais: 'Cefaleia, diarreia, náuseas, dor abdominal, flatulência',
      posologia: 'Adultos: 20mg a 40mg uma vez ao dia, pela manhã, antes do café',
      categoria: 'Inibidor da Bomba de Prótons'
    },
    'losartana': {
      nome: 'Losartana',
      principioAtivo: 'Losartana Potássica',
      dosagem: '50mg a 100mg',
      indicacao: 'Anti-hipertensivo para tratamento de hipertensão arterial e proteção renal',
      contraindicacoes: 'Hipersensibilidade, gestação, hipercalemia grave',
      efeitosColaterais: 'Tontura, hipotensão, hipercalemia, fadiga',
      posologia: 'Adultos: 50mg uma vez ao dia, podendo aumentar para 100mg/dia',
      categoria: 'Anti-hipertensivo (BRA)'
    },
    'metformina': {
      nome: 'Metformina',
      principioAtivo: 'Cloridrato de Metformina',
      dosagem: '500mg a 850mg',
      indicacao: 'Antidiabético oral para diabetes mellitus tipo 2',
      contraindicacoes: 'Insuficiência renal, acidose metabólica, insuficiência cardíaca grave',
      efeitosColaterais: 'Desconforto gastrointestinal, diarreia, náuseas, sabor metálico',
      posologia: 'Adultos: Iniciar com 500mg 2x/dia, aumentar gradualmente. Máximo: 2550mg/dia',
      categoria: 'Antidiabético Oral (Biguanida)'
    },
    'sinvastatina': {
      nome: 'Sinvastatina',
      principioAtivo: 'Sinvastatina',
      dosagem: '10mg a 40mg',
      indicacao: 'Hipolipemiante para redução do colesterol e prevenção cardiovascular',
      contraindicacoes: 'Doença hepática ativa, gestação, lactação',
      efeitosColaterais: 'Mialgia, elevação de enzimas hepáticas, cefaleia, constipação',
      posologia: 'Adultos: 10mg a 40mg uma vez ao dia, à noite',
      categoria: 'Hipolipemiante (Estatina)'
    },
    'enalapril': {
      nome: 'Enalapril',
      principioAtivo: 'Maleato de Enalapril',
      dosagem: '5mg a 20mg',
      indicacao: 'Anti-hipertensivo e tratamento de insuficiência cardíaca',
      contraindicacoes: 'Hipersensibilidade a IECA, angioedema prévio, gestação',
      efeitosColaterais: 'Tosse seca, tontura, hipotensão, hipercalemia',
      posologia: 'Adultos: Iniciar com 5mg/dia, ajustar conforme resposta. Máximo: 40mg/dia',
      categoria: 'Anti-hipertensivo (IECA)'
    },
    'levotiroxina': {
      nome: 'Levotiroxina',
      principioAtivo: 'Levotiroxina Sódica',
      dosagem: '25mcg a 200mcg',
      indicacao: 'Reposição hormonal para hipotireoidismo',
      contraindicacoes: 'Tireotoxicose não tratada, infarto agudo do miocárdio',
      efeitosColaterais: 'Palpitações, tremores, insônia, perda de peso (em superdosagem)',
      posologia: 'Adultos: Dose individualizada, geralmente 1,6mcg/kg/dia, em jejum',
      categoria: 'Hormônio Tireoidiano'
    }
  };

  const buscarMedicamento = () => {
    setCarregando(true);
    setErro('');
    setMedicamento(null);

    // Simular delay de busca
    setTimeout(() => {
      const buscaNormalizada = busca.toLowerCase().trim();
      const medicamentoEncontrado = baseMedicamentos[buscaNormalizada];

      if (medicamentoEncontrado) {
        setMedicamento(medicamentoEncontrado);
      } else {
        setErro('Medicamento não encontrado na base de dados. Tente outro nome.');
      }
      setCarregando(false);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      buscarMedicamento();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Pill className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Consulta de Medicamentos
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Busque informações detalhadas sobre medicamentos
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Digite o nome do medicamento..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <button
              onClick={buscarMedicamento}
              disabled={!busca.trim() || carregando}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {carregando ? 'Buscando...' : 'Buscar'}
            </button>
          </div>

          {/* Sugestões */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-2">Medicamentos disponíveis:</p>
            <div className="flex flex-wrap gap-2">
              {Object.keys(baseMedicamentos).map((med) => (
                <button
                  key={med}
                  onClick={() => setBusca(med)}
                  className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full hover:bg-blue-200 transition-colors"
                >
                  {baseMedicamentos[med].nome}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Error Message */}
        {erro && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-red-700 text-sm">{erro}</p>
            </div>
          </div>
        )}

        {/* Resultado */}
        {medicamento && (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Header do Medicamento */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 text-white">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-2">{medicamento.nome}</h2>
                  <p className="text-blue-100 text-sm">
                    Princípio Ativo: <span className="font-semibold">{medicamento.principioAtivo}</span>
                  </p>
                  <div className="mt-3 inline-block bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full">
                    <p className="text-sm font-medium">{medicamento.categoria}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Informações Detalhadas */}
            <div className="p-6 space-y-6">
              {/* Dosagem */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Droplet className="w-5 h-5 text-purple-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Dosagem</h3>
                  <p className="text-gray-700 text-sm">{medicamento.dosagem}</p>
                </div>
              </div>

              {/* Indicação */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Info className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Indicação</h3>
                  <p className="text-gray-700 text-sm">{medicamento.indicacao}</p>
                </div>
              </div>

              {/* Posologia */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">Posologia</h3>
                  <p className="text-gray-700 text-sm">{medicamento.posologia}</p>
                </div>
              </div>

              {/* Contraindicações */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-900 mb-1">Contraindicações</h3>
                    <p className="text-red-800 text-sm">{medicamento.contraindicacoes}</p>
                  </div>
                </div>
              </div>

              {/* Efeitos Colaterais */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-amber-900 mb-1">Efeitos Colaterais</h3>
                    <p className="text-amber-800 text-sm">{medicamento.efeitosColaterais}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer com Aviso */}
            <div className="bg-gray-50 p-4 border-t border-gray-200">
              <p className="text-xs text-gray-600 text-center">
                ⚠️ Estas informações são apenas educacionais. Sempre consulte um médico ou farmacêutico antes de usar qualquer medicamento.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
