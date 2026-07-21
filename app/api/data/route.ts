import { NextResponse } from 'next/server';

// Datos en memoria para la demo inicial
let projectData = {
  target: 25110,
  saved: 8450,
  history: [
    { id: '1', amount: 1800, description: 'Salary', date: '2026.07.20', type: 'income' },
    { id: '2', amount: 250, description: 'Food', date: '2026.07.19', type: 'expense' }
  ]
};

export async function GET() {
  return NextResponse.json(projectData);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { secret, amount, description, type } = body;

  // Verificamos tu contraseña
  if (secret !== process.env.ADMIN_SECRET && secret !== 'pa13-admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const numAmount = Number(amount);
  if (type === 'income') {
    projectData.saved += numAmount;
  } else {
    projectData.saved -= numAmount;
  }

  const newEntry = {
    id: Date.now().toString(),
    amount: numAmount,
    description,
    date: new Date().toISOString().split('T')[0].replace(/-/g, '.'),
    type
  };

  projectData.history.unshift(newEntry);
  if (projectData.history.length > 10) {
    projectData.history = projectData.history.slice(0, 10);
  }

  return NextResponse.json(projectData);
}
