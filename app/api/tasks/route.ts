import { db } from '@/lib/database';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const tasks = db.prepare('SELECT * FROM tasks ORDER BY created_at DESC').all();
    return NextResponse.json({ tasks });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { id, title, description, status, priority, assignee, column_id } = body;
    
    const stmt = db.prepare(`
      INSERT INTO tasks (id, title, description, status, priority, assignee, column_id)
      VALUES (@id, @title, @description, @status, @priority, @assignee, @column_id)
    `);
    
    stmt.run({ id, title, description, status, priority, assignee, column_id });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create task' }, { status: 500 });
  }
}