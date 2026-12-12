'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const questions = [
  {
    id: 1,
    question: "Un sistema presenta presión de succión baja, superheat alto y Delta T bajo. ¿Cuál es la causa más probable?",
    options: [
      "Exceso de refrigerante",
      "Falta de refrigerante o restricción en la línea de líquido",
      "Condensador sucio",
      "Compresor con válvulas dañadas"
    ],
    correct: 1
  },
  {
    id: 2,
    question: "¿Qué indica un subcooling alto con presión de descarga elevada?",
    options: [
      "Falta de refrigerante",
      "Sobrecarga de refrigerante o problema de rechazo de calor",
      "Evaporador congelado",
      "Filtro de aire limpio"
    ],
    correct: 1
  },
  {
    id: 3,
    question: "¿Cuál es el orden correcto de diagnóstico en un sistema que no enfría?",
    options: [
      "Refrigeración → Electricidad → Flujo de aire",
      "Energía → Flujo de aire → Refrigeración → Electrónica",
      "Electrónica → Refrigeración → Energía",
      "Flujo de aire → Electrónica → Energía"
    ],
    correct: 1
  },
  {
    id: 4,
    question: "¿Por qué los aceites POE son más problemáticos que los minerales en sistemas con humedad?",
    options: [
      "Son más viscosos",
      "Son altamente higroscópicos y forman ácidos con la humedad",
      "No lubrican adecuadamente",
      "Se evaporan más rápido"
    ],
    correct: 1
  },
  {
    id: 5,
    question: "¿Cuál es la diferencia principal entre un tubo capilar y una válvula TXV?",
    options: [
      "El capilar regula según la carga, la TXV es fija",
      "La TXV regula el flujo según el superheat, el capilar es de orificio fijo",
      "No hay diferencia funcional",
      "El capilar es más eficiente en cargas variables"
    ],
    correct: 1
  },
  {
    id: 6,
    question: "Un compresor presenta amperaje alto y presión de descarga elevada. ¿Qué revisar primero?",
    options: [
      "El capacitor de arranque",
      "El condensador y flujo de aire exterior",
      "El termostato",
      "El filtro deshidratador"
    ],
    correct: 1
  },
  {
    id: 7,
    question: "¿Qué refrigerante requiere manejo especial por su clasificación A2L (ligeramente inflamable)?",
    options: [
      "R-410A",
      "R-32",
      "R-134a",
      "R-22"
    ],
    correct: 1
  },
  {
    id: 8,
    question: "¿Cuál es el vacío mínimo recomendado antes de cargar un sistema?",
    options: [
      "500 micrones",
      "1000 micrones",
      "2000 micrones",
      "29 pulgadas de Hg"
    ],
    correct: 0
  },
  {
    id: 9,
    question: "Un sistema inverter modula la capacidad del compresor. ¿Qué ventaja principal ofrece?",
    options: [
      "Menor costo inicial",
      "Mayor eficiencia al ajustar la capacidad a la demanda",
      "Más fácil de reparar",
      "No requiere mantenimiento"
    ],
    correct: 1
  },
  {
    id: 10,
    question: "¿Qué indica un Delta T de 8°C cuando el esperado es 15-20°C en un sistema de aire acondicionado?",
    options: [
      "Funcionamiento óptimo",
      "Problema de flujo de aire o capacidad insuficiente",
      "Exceso de refrigerante",
      "Termostato calibrado correctamente"
    ],
    correct: 1
  },
  {
    id: 11,
    question: "¿Por qué es importante recuperar el refrigerante antes de abrir un sistema?",
    options: [
      "Para ahorrar dinero únicamente",
      "Por regulación ambiental y para reutilizar el refrigerante",
      "No es necesario en sistemas pequeños",
      "Solo si el refrigerante está contaminado"
    ],
    correct: 1
  },
  {
    id: 12,
    question: "Un cliente reporta que el equipo enfría pero consume mucha electricidad. ¿Qué verificar?",
    options: [
      "Solo el termostato",
      "Condensador sucio, carga de refrigerante y eficiencia del compresor",
      "Únicamente el filtro de aire",
      "La marca del equipo"
    ],
    correct: 1
  },
  {
    id: 13,
    question: "¿Qué consecuencia tiene un vacío incompleto en un sistema con aceite POE?",
    options: [
      "Mayor eficiencia",
      "Formación de ácidos y daño al compresor",
      "Menor consumo eléctrico",
      "Mejor transferencia de calor"
    ],
    correct: 1
  },
  {
    id: 14,
    question: "En un heat pump, ¿qué componente invierte el ciclo para calefacción?",
    options: [
      "El compresor",
      "La válvula de 4 vías (reversing valve)",
      "El condensador",
      "El termostato"
    ],
    correct: 1
  },
  {
    id: 15,
    question: "¿Cómo comunicar profesionalmente un presupuesto al cliente?",
    options: [
      "Dar el precio más bajo posible sin explicar",
      "Explicar el diagnóstico, opciones de reparación y costos asociados",
      "Presionar para que acepte inmediatamente",
      "No dar presupuesto hasta terminar el trabajo"
    ],
    correct: 1
  },
  {
    id: 16,
    question: "Un sistema presenta superheat de 5°C con TXV. ¿Es esto normal?",
    options: [
      "Sí, es el rango ideal",
      "No, indica posible sobrecarga o TXV mal ajustada",
      "Depende del refrigerante",
      "Solo es normal en sistemas inverter"
    ],
    correct: 1
  },
  {
    id: 17,
    question: "¿Qué mide el subcooling en un sistema de refrigeración?",
    options: [
      "La temperatura del aire de salida",
      "Cuántos grados está el líquido por debajo de su temperatura de saturación",
      "La presión del evaporador",
      "La eficiencia del compresor"
    ],
    correct: 1
  },
  {
    id: 18,
    question: "¿Cuál es la presión de saturación aproximada del R-410A a 5°C?",
    options: [
      "50 psig",
      "120 psig",
      "200 psig",
      "300 psig"
    ],
    correct: 1
  },
  {
    id: 19,
    question: "Un filtro deshidratador saturado puede causar:",
    options: [
      "Mayor eficiencia del sistema",
      "Restricción en la línea de líquido y bajo subcooling",
      "Sobrecalentamiento del compresor únicamente",
      "No afecta el funcionamiento"
    ],
    correct: 1
  },
  {
    id: 20,
    question: "¿Qué precaución especial requiere el manejo de refrigerantes A2L como el R-32?",
    options: [
      "Ninguna, son iguales a los A1",
      "Ventilación adecuada y evitar fuentes de ignición",
      "Solo usar guantes especiales",
      "Almacenar en lugares cerrados"
    ],
    correct: 1
  },
  {
    id: 21,
    question: "¿Qué indica una diferencia de temperatura excesiva entre la entrada y salida del condensador?",
    options: [
      "Funcionamiento normal",
      "Posible suciedad o problema de flujo de aire",
      "Falta de refrigerante",
      "Compresor eficiente"
    ],
    correct: 1
  },
  {
    id: 22,
    question: "En un sistema con fuga lenta, ¿qué síntoma aparece primero?",
    options: [
      "El compresor se quema inmediatamente",
      "Disminución gradual de capacidad y aumento de superheat",
      "El sistema deja de funcionar de inmediato",
      "Aumento de la presión de descarga"
    ],
    correct: 1
  },
  {
    id: 23,
    question: "¿Por qué es importante el nitrógeno durante la soldadura de tuberías?",
    options: [
      "Para enfriar las tuberías",
      "Para evitar la formación de óxido interno (escama)",
      "Para detectar fugas",
      "No es necesario"
    ],
    correct: 1
  },
  {
    id: 24,
    question: "Un cliente insiste en que el equipo funciona bien, pero las mediciones indican bajo rendimiento. ¿Qué hacer?",
    options: [
      "Aceptar la opinión del cliente",
      "Mostrar las mediciones y explicar el diagnóstico con datos",
      "Recomendar cambiar el equipo inmediatamente",
      "Ignorar las mediciones"
    ],
    correct: 1
  },
  {
    id: 25,
    question: "¿Cuál es el propósito del capacitor de marcha en un motor monofásico?",
    options: [
      "Aumentar el voltaje de alimentación",
      "Mejorar el factor de potencia y eficiencia del motor",
      "Proteger contra sobrecargas",
      "Invertir la rotación del motor"
    ],
    correct: 1
  }
]

export default function Examen() {
  const router = useRouter()
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [timeLeft, setTimeLeft] = useState(3600)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (finished) return
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          finishExam()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [finished])

  const selectAnswer = (index: number) => {
    const newAnswers = [...answers]
    newAnswers[current] = index
    setAnswers(newAnswers)
  }

  const finishExam = () => {
    setFinished(true)
    const score = answers.reduce((acc, ans, i) => acc + (ans === questions[i]?.correct ? 1 : 0), 0)
    const percentage = Math.round((score / questions.length) * 100)
    if (percentage >= 85) {
      setTimeout(() => router.push(`/certificado?score=${percentage}`), 2000)
    }
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  if (finished) {
    const score = answers.reduce((acc, ans, i) => acc + (ans === questions[i]?.correct ? 1 : 0), 0)
    const percentage = Math.round((score / questions.length) * 100)
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-3xl font-semibold">Examen finalizado</h1>
          <p className="mt-4 text-xl">Tu calificación: {percentage}%</p>
          <p className="text-sm text-zinc-500 mt-2">{score} de {questions.length} correctas</p>
          {percentage >= 85 ? (
            <p className="mt-4 text-emerald-400">¡Aprobado! Redirigiendo al certificado...</p>
          ) : (
            <div>
              <p className="mt-4 text-zinc-400">Necesitas al menos 85% para obtener el certificado.</p>
              <a href="/dashboard" className="inline-block mt-4 text-sm text-zinc-500 hover:text-white">Volver al curso</a>
            </div>
          )}
        </div>
      </div>
    )
  }

  const q = questions[current]

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800 px-4 md:px-8 py-4 flex justify-between items-center">
        <h1 className="font-medium text-sm md:text-base">Examen Final - ProAire Academy</h1>
        <div className="text-sm text-zinc-400">{formatTime(timeLeft)}</div>
      </header>
      <div className="max-w-2xl mx-auto p-4 md:p-8">
        <div className="text-sm text-zinc-500 mb-2">Pregunta {current + 1} de {questions.length}</div>
        <h2 className="text-lg md:text-xl font-medium">{q.question}</h2>
        <div className="mt-6 space-y-3">
          {q.options.map((opt, i) => (
            <button key={i} onClick={() => selectAnswer(i)} className={`w-full text-left px-4 py-3 border rounded-lg transition text-sm md:text-base ${answers[current] === i ? 'border-emerald-500 bg-emerald-500/10' : 'border-zinc-800 hover:bg-zinc-900'}`}>
              {opt}
            </button>
          ))}
        </div>
        <div className="mt-8 flex justify-between">
          <button onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0} className="px-4 md:px-5 py-2 border border-zinc-800 rounded-lg disabled:opacity-30 text-sm">
            Anterior
          </button>
          {current === questions.length - 1 ? (
            <button onClick={finishExam} className="px-4 md:px-5 py-2 bg-emerald-500 text-black rounded-lg text-sm">Finalizar examen</button>
          ) : (
            <button onClick={() => setCurrent(c => c + 1)} className="px-4 md:px-5 py-2 bg-emerald-500 text-black rounded-lg text-sm">Siguiente</button>
          )}
        </div>
      </div>
    </div>
  )
}
