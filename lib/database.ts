import Database from 'better-sqlite3';
import { join } from 'path';

const dbPath = join(process.cwd(), 'mission-control.db');
export const db = new Database(dbPath);

db.pragma('journal_mode = WAL');

export function initDatabase() {
  // Agents table
  db.exec(`
    CREATE TABLE IF NOT EXISTS agents (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      emoji TEXT,
      role TEXT,
      status TEXT DEFAULT 'idle',
      current_task TEXT,
      last_activity DATETIME,
      capabilities TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Tasks table
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT DEFAULT 'backlog',
      priority TEXT DEFAULT 'medium',
      assignee TEXT,
      column_id TEXT,
      due_date DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Schedule table
  db.exec(`
    CREATE TABLE IF NOT EXISTS schedule (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      start_time DATETIME,
      end_time DATETIME,
      type TEXT,
      status TEXT DEFAULT 'scheduled',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Activity log
  db.exec(`
    CREATE TABLE IF NOT EXISTS activity_log (
      id TEXT PRIMARY KEY,
      agent_id TEXT,
      action TEXT,
      details TEXT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Metrics
  db.exec(`
    CREATE TABLE IF NOT EXISTS metrics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      value REAL,
      recorded_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Insert default agents
  const agents = [
    { id: 'vlad', name: 'Vlad', emoji: '🎯', role: 'Chief of Staff', status: 'active', capabilities: 'Coordination, Strategy, Execution' },
    { id: 'architect', name: 'ARCHITECT', emoji: '🏗️', role: 'Design & Dev Specialist', status: 'active', current_task: 'Building Mission Control', capabilities: 'Full-stack, SEO, Conversion Optimization' },
    { id: 'trading-bot', name: 'TradingBot', emoji: '📈', role: 'Trading Specialist', status: 'idle', capabilities: 'Market Analysis, Risk Management' },
    { id: 'social-agent', name: 'SocialAgent', emoji: '📱', role: 'Social Media', status: 'idle', capabilities: 'Content Creation, Engagement' },
    { id: 'crm-agent', name: 'CRMAgent', emoji: '🤝', role: 'CRM & Outreach', status: 'idle', capabilities: 'Lead Management, Email Automation' }
  ];

  const insertAgent = db.prepare(`
    INSERT OR IGNORE INTO agents (id, name, emoji, role, status, capabilities)
    VALUES (@id, @name, @emoji, @role, @status, @capabilities)
  `);

  agents.forEach(agent => insertAgent.run(agent));

  console.log('Database initialized successfully');
}

initDatabase();