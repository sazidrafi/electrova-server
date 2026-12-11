import { collections } from "../../config/db";

const isUserExists = async (email) => {
  const usersCollection = collections.users;
  const existingUser = await usersCollection().findOne({ email });
  // existingUser = null if user not exists
  {
    return existingUser === null ? false : true;
  }
};

const findUser = async (email) => {
  const usersCollection = collections.users;
  const user = await usersCollection().findOne({ email });
  return user ?? null;
};

const createUser = async (name, email, role, hashedPassword) => {
  const usersCollection = collections.users;
  const now = new Date();
  const userRes = await usersCollection().insertOne({
    name,
    email,
    role,
    hashedPassword,
    createdAt: now,
    updatedAt: now,
  });
  // userRes: acknowledged, insertedId
  return {
    _id: userRes.insertedId,
    name,
    email,
    role,
    createdAt: now,
    updatedAt: now,
  };
};

export const authRepository = {
  isUserExists,
  createUser,
  findUser,
};
