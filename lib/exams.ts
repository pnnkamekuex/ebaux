import { ObjectId } from 'mongodb';

import clientPromise from './mongodb';

const DB_NAME = process.env.MONGODB_DB ?? 'ebaux';
const EXAMS_COLLECTION = process.env.EXAMS_COLLECTION ?? 'exams';

type RawExam = {
  _id?: unknown;
  subject?: unknown;
  userName?: unknown;
  difficulty?: unknown;
  university?: unknown;
  year?: unknown;
  createdAt?: unknown;
};

export type LatestExam = {
  id: string;
  subject: string;
  userName: string;
  difficulty: string;
  university: string;
  year: string;
};

export async function getExamStats(): Promise<{ totalExams: number }> {
  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const collection = db.collection<RawExam>(EXAMS_COLLECTION);

    const totalExams = await collection.countDocuments();

    return { totalExams };
  } catch (error) {
    console.error('[getExamStats] Failed to retrieve exam statistics', error);
    return { totalExams: 0 };
  }
}

function normalizeString(value: unknown, fallback: string): string {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed.length > 0) {
      return trimmed;
    }
  }

  return fallback;
}

function normalizeYear(value: unknown): string {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }

  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed.length > 0) {
      return trimmed;
    }
  }

  return '—';
}

function normalizeId(id: unknown, fallback: string): string {
  if (id instanceof ObjectId) {
    return id.toHexString();
  }

  if (typeof id === 'string') {
    return id;
  }

  if (id && typeof (id as { toString?: () => string }).toString === 'function') {
    return (id as { toString: () => string }).toString();
  }

  return fallback;
}

export async function getLatestExams(limit = 6): Promise<LatestExam[]> {
  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const collection = db.collection<RawExam>(EXAMS_COLLECTION);

    const results = await collection
      .find({}, { projection: { subject: 1, userName: 1, difficulty: 1, university: 1, year: 1, createdAt: 1 } })
      .sort({ createdAt: -1, _id: -1 })
      .limit(limit)
      .toArray();

    return results.map((exam, index) => ({
      id: normalizeId(exam._id, `exam-${index}`),
      subject: normalizeString(exam.subject, 'Asignatura no especificada'),
      userName: normalizeString(exam.userName, 'Usuario anónimo'),
      difficulty: normalizeString(exam.difficulty, 'Dificultad no definida'),
      university: normalizeString(exam.university, 'Universidad sin especificar'),
      year: normalizeYear(exam.year),
    }));
  } catch (error) {
    console.error('[getLatestExams] Failed to retrieve latest exams', error);
    return [];
  }
}