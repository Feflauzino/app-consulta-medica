'use client';

import { useState } from 'react';
import { Calculator, User, Weight, Ruler, Calendar, AlertCircle } from 'lucide-react';
import type { DadosPaciente, DosagemCalculada } from '@/lib/types';

export default function DosagemPage() {
  const [paciente, setPaciente] = useState<DadosPaciente>({
    peso: 0,
    altura: 0,
    idade: 0,
    sexo: 'masculino',
  });
  const [medicamentoSelecionado, setMedicamentoSelecionado] = useState('');
  const [resultado, setResultado] = useState<DosagemCalculada | null>(null);

  const medicamentos = [
    { nome: 'Paracetamol', dosePadrao: 500, unidade: 'mg', maxDiaria: 4000 },
    { nome: 'Ibuprofeno', dosePadrao: 400, unidade: 'mg', maxDiaria: 2400 },
    { nome: 'Amoxicilina', dosePadrao: 500, unidade: 'mg', maxDiaria: 3000 },
    { nome: 'Dipirona', dosePadrao: 500, unidade: 'mg', maxDiaria: 4000 },
    { nome: 'Omeprazol', dosePadrao: 20, unidade: 'mg', maxDiaria: 40 },
  ];

  const calcularDosagem = () => {
    if (!medicamentoSelecionado || paciente.peso === 0 || paciente.idade === 0) {
      alert('Preencha todos os campos obrigatórios.');
      return;
    }

    const med = medicamentos.find(m => m.nome.toLowerCase() === medicamentoSelecionado.toLowerCase());
    
    // Se o medicamento não estiver na lista, usar valores padrão genéricos
    const medicamentoInfo = med || {
      nome: medicamentoSelecionado,
      dosePadrao: 500,
      unidade: 'mg',
      maxDiaria: 2000
    };

    let doseCalculada = medicamentoInfo.dosePadrao;
    const observacoes: string[] = [];

    // Ajuste por peso (para adultos, dose padrão é para ~70kg)
    if (paciente.peso < 50) {
      doseCalculada = doseCalculada * 0.7;
      observacoes.push('Dose reduzida devido ao peso abaixo de 50kg');
    } else if (paciente.peso > 90) {
      doseCalculada = doseCalculada * 1.2;
      observacoes.push('Dose aumentada devido ao peso acima de 90kg');
    }

    // Ajuste por idade
    if (paciente.idade < 12) {
      doseCalculada = doseCalculada * 0.5;
      observacoes.push('Dose pediátrica reduzida (consulte pediatra)');
    } else if (paciente.idade > 65) {
      doseCalculada = doseCalculada * 0.8;
      observacoes.push('Dose reduzida para idosos');
    }

    // Cálculo do IMC para observações adicionais
    const imc = paciente.peso / Math.pow(paciente.altura / 100, 2);
    if (imc < 18.5) {
      observacoes.push('IMC baixo: considere ajuste adicional com médico');
    } else if (imc > 30) {
      observacoes.push('IMC elevado: pode necessitar ajuste de dose');
    }

    // Frequência baseada no medicamento
    let frequencia = 'A cada 8 horas';
    if (medicamentoSelecionado.toLowerCase() === 'omeprazol') {
      frequencia = '1 vez ao dia (em jejum)';
    } else if (medicamentoSelecionado.toLowerCase() === 'ibuprofeno') {
      frequencia = 'A cada 6-8 horas (com alimento)';
    }

    // Arredondar para valores práticos
    doseCalculada = Math.round(doseCalculada / 50) * 50;

    observacoes.push(`Dose máxima diária: ${medicamentoInfo.maxDiaria}${medicamentoInfo.unidade}`);
    observacoes.push('Sempre consulte um médico antes de iniciar tratamento');
    
    if (!med) {
      observacoes.push('⚠️ Medicamento não está na base de dados. Valores estimados - consulte um médico.');
    }

    setResultado({
      medicamento: medicamentoSelecionado,
      dosePadrao: medicamentoInfo.dosePadrao,
      doseCalculada,
      unidade: medicamentoInfo.unidade,
      frequencia,
      observacoes,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center">
              <Calculator className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Calculadora de Dosagem
          </h1>
          <p className="text-gray-600">
            Calcule a dosagem adequada baseada no perfil do paciente
          </p>
        </div>

        {/* Formulário */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Dados do Paciente</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Peso */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Weight className="w-4 h-4" />
                Peso (kg) *
              </label>
              <input
                type="number"
                value={paciente.peso || ''}
                onChange={(e) => setPaciente({ ...paciente, peso: Number(e.target.value) })}
                placeholder="Ex: 70"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            {/* Altura */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Ruler className="w-4 h-4" />
                Altura (cm) *
              </label>
              <input
                type="number"
                value={paciente.altura || ''}
                onChange={(e) => setPaciente({ ...paciente, altura: Number(e.target.value) })}
                placeholder="Ex: 170"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            {/* Idade */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <Calendar className="w-4 h-4" />
                Idade (anos) *
              </label>
              <input
                type="number"
                value={paciente.idade || ''}
                onChange={(e) => setPaciente({ ...paciente, idade: Number(e.target.value) })}
                placeholder="Ex: 30"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            {/* Sexo */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <User className="w-4 h-4" />
                Sexo *
              </label>
              <select
                value={paciente.sexo}
                onChange={(e) => setPaciente({ ...paciente, sexo: e.target.value as 'masculino' | 'feminino' })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="masculino">Masculino</option>
                <option value="feminino">Feminino</option>
              </select>
            </div>
          </div>

          {/* Medicamento - AGORA É INPUT DE TEXTO */}
          <div className="mt-6">
            <label className="text-sm font-semibold text-gray-700 mb-2 block">
              Medicamento *
            </label>
            <input
              type="text"
              value={medicamentoSelecionado}
              onChange={(e) => setMedicamentoSelecionado(e.target.value)}
              placeholder="Digite o nome do medicamento (ex: Paracetamol, Ibuprofeno...)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <button
            onClick={calcularDosagem}
            className="w-full mt-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-700 text-white rounded-lg font-bold hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Calculator className="w-5 h-5" />
            Calcular Dosagem
          </button>
        </div>

        {/* Resultado */}
        {resultado && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Dosagem Calculada</h2>
                <p className="text-gray-600">{resultado.medicamento}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Dose Padrão</p>
                <p className="text-2xl font-bold text-blue-900">
                  {resultado.dosePadrao} {resultado.unidade}
                </p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Dose Calculada</p>
                <p className="text-2xl font-bold text-green-900">
                  {resultado.doseCalculada} {resultado.unidade}
                </p>
              </div>
            </div>

            <div className="bg-cyan-50 p-4 rounded-lg mb-6">
              <p className="text-sm font-semibold text-gray-700 mb-1">Frequência</p>
              <p className="text-lg text-gray-900">{resultado.frequencia}</p>
            </div>

            <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-amber-900 mb-2">Observações Importantes:</h3>
                  <ul className="space-y-1 text-sm text-amber-800">
                    {resultado.observacoes.map((obs, index) => (
                      <li key={index}>• {obs}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
