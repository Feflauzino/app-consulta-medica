'use client';

import { useState } from 'react';
import { Pill, AlertTriangle, CheckCircle, XCircle, Search, Trash2 } from 'lucide-react';
import type { InteracaoMedicamentosa } from '@/lib/types';

export default function InteracaoPage() {
  const [medicamentos, setMedicamentos] = useState<string[]>([]);
  const [inputMedicamento, setInputMedicamento] = useState('');
  const [resultado, setResultado] = useState<InteracaoMedicamentosa | null>(null);
  const [loading, setLoading] = useState(false);

  // Base de dados simulada de interações (em produção, viria de uma API)
  const baseInteracoes: Record<string, InteracaoMedicamentosa> = {
    'varfarina-aspirina': {
      medicamento1: 'Varfarina',
      medicamento2: 'Aspirina',
      nivelRisco: 'grave',
      descricao: 'Risco aumentado de sangramento grave. Ambos os medicamentos afetam a coagulação sanguínea.',
      recomendacao: 'NÃO USE JUNTOS sem supervisão médica rigorosa. Consulte seu médico imediatamente.',
    },
    'omeprazol-clopidogrel': {
      medicamento1: 'Omeprazol',
      medicamento2: 'Clopidogrel',
      nivelRisco: 'alto',
      descricao: 'O omeprazol pode reduzir a eficácia do clopidogrel, aumentando risco cardiovascular.',
      recomendacao: 'Evite o uso conjunto. Considere alternativas como pantoprazol com orientação médica.',
    },
    'ibuprofeno-aspirina': {
      medicamento1: 'Ibuprofeno',
      medicamento2: 'Aspirina',
      nivelRisco: 'moderado',
      descricao: 'Risco aumentado de problemas gastrointestinais e sangramento.',
      recomendacao: 'Use com cautela e apenas sob orientação médica. Não use por períodos prolongados.',
    },
    'paracetamol-dipirona': {
      medicamento1: 'Paracetamol',
      medicamento2: 'Dipirona',
      nivelRisco: 'baixo',
      descricao: 'Interação mínima. Ambos são analgésicos com mecanismos diferentes.',
      recomendacao: 'Pode ser usado em conjunto com orientação médica, respeitando as doses recomendadas.',
    },
  };

  const adicionarMedicamento = () => {
    if (inputMedicamento.trim() && !medicamentos.includes(inputMedicamento.trim())) {
      setMedicamentos([...medicamentos, inputMedicamento.trim()]);
      setInputMedicamento('');
      setResultado(null);
    }
  };

  const removerMedicamento = (index: number) => {
    setMedicamentos(medicamentos.filter((_, i) => i !== index));
    setResultado(null);
  };

  const verificarInteracao = () => {
    if (medicamentos.length < 2) {
      alert('Adicione pelo menos 2 medicamentos para verificar interações.');
      return;
    }

    setLoading(true);
    
    // Simula chamada de API
    setTimeout(() => {
      const med1 = medicamentos[0].toLowerCase();
      const med2 = medicamentos[1].toLowerCase();
      
      const chave1 = `${med1}-${med2}`;
      const chave2 = `${med2}-${med1}`;
      
      const interacao = baseInteracoes[chave1] || baseInteracoes[chave2];
      
      if (interacao) {
        setResultado(interacao);
      } else {
        setResultado({
          medicamento1: medicamentos[0],
          medicamento2: medicamentos[1],
          nivelRisco: 'baixo',
          descricao: 'Nenhuma interação significativa conhecida entre estes medicamentos.',
          recomendacao: 'Sempre consulte seu médico ou farmacêutico antes de combinar medicamentos.',
        });
      }
      
      setLoading(false);
    }, 1000);
  };

  const getRiscoColor = (nivel: string) => {
    switch (nivel) {
      case 'grave':
        return 'bg-red-100 border-red-500 text-red-900';
      case 'alto':
        return 'bg-orange-100 border-orange-500 text-orange-900';
      case 'moderado':
        return 'bg-amber-100 border-amber-500 text-amber-900';
      case 'baixo':
        return 'bg-green-100 border-green-500 text-green-900';
      default:
        return 'bg-gray-100 border-gray-500 text-gray-900';
    }
  };

  const getRiscoIcon = (nivel: string) => {
    switch (nivel) {
      case 'grave':
      case 'alto':
        return <XCircle className="w-8 h-8" />;
      case 'moderado':
        return <AlertTriangle className="w-8 h-8" />;
      case 'baixo':
        return <CheckCircle className="w-8 h-8" />;
      default:
        return <AlertTriangle className="w-8 h-8" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl flex items-center justify-center">
              <Pill className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Verificador de Interações Medicamentosas
          </h1>
          <p className="text-gray-600">
            Verifique se há interações perigosas entre seus medicamentos
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Adicionar Medicamentos</h2>
          
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={inputMedicamento}
              onChange={(e) => setInputMedicamento(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && adicionarMedicamento()}
              placeholder="Digite o nome do medicamento..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
            />
            <button
              onClick={adicionarMedicamento}
              className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
            >
              Adicionar
            </button>
          </div>

          {/* Lista de Medicamentos */}
          {medicamentos.length > 0 && (
            <div className="space-y-2 mb-4">
              <h3 className="font-semibold text-gray-700 text-sm">Medicamentos adicionados:</h3>
              {medicamentos.map((med, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-red-50 px-4 py-2 rounded-lg"
                >
                  <span className="text-gray-900 font-medium">{med}</span>
                  <button
                    onClick={() => removerMedicamento(index)}
                    className="text-red-600 hover:text-red-800 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            onClick={verificarInteracao}
            disabled={medicamentos.length < 2 || loading}
            className="w-full py-3 bg-gradient-to-r from-red-600 to-pink-700 text-white rounded-lg font-bold hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Search className="w-5 h-5" />
            {loading ? 'Verificando...' : 'Verificar Interações'}
          </button>
        </div>

        {/* Resultado */}
        {resultado && (
          <div className={`rounded-2xl shadow-lg p-6 border-l-4 ${getRiscoColor(resultado.nivelRisco)}`}>
            <div className="flex items-start gap-4 mb-4">
              {getRiscoIcon(resultado.nivelRisco)}
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">
                  Nível de Risco: {resultado.nivelRisco.toUpperCase()}
                </h2>
                <p className="text-sm opacity-75">
                  {resultado.medicamento1} + {resultado.medicamento2}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-bold mb-2">Descrição:</h3>
                <p>{resultado.descricao}</p>
              </div>

              <div>
                <h3 className="font-bold mb-2">Recomendação:</h3>
                <p className="font-semibold">{resultado.recomendacao}</p>
              </div>
            </div>
          </div>
        )}

        {/* Exemplos */}
        <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
          <h3 className="font-bold text-gray-900 mb-4">💡 Exemplos para testar:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="bg-red-50 p-3 rounded-lg">
              <span className="font-semibold text-red-900">Alto Risco:</span>
              <p className="text-gray-700">Varfarina + Aspirina</p>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <span className="font-semibold text-orange-900">Risco Moderado:</span>
              <p className="text-gray-700">Omeprazol + Clopidogrel</p>
            </div>
            <div className="bg-amber-50 p-3 rounded-lg">
              <span className="font-semibold text-amber-900">Cautela:</span>
              <p className="text-gray-700">Ibuprofeno + Aspirina</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <span className="font-semibold text-green-900">Baixo Risco:</span>
              <p className="text-gray-700">Paracetamol + Dipirona</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
