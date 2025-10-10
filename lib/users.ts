
import clientPromise from './mongodb';

const DB_NAME = process.env.MONGODB_DB ?? 'ebaux';
const USERS_COLLECTION = process.env.USERS_COLLECTION ?? 'users';

export type UserStats = {
  totalUsers: number;
};

export async function getUserStats(): Promise<UserStats> {
  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const collection = db.collection(USERS_COLLECTION);

    const totalUsers = await collection.countDocuments();

    return { totalUsers };
  } catch (error) {
    console.error('[getUserStats] Failed to retrieve user statistics', error);
    return { totalUsers: 0 };
  }
}
