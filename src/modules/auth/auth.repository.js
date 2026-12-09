import { collections } from "../../config/db";

const findUser = async (email) => {
  const usersCollection = collections.users;
  const existingUser = await usersCollection().findOne({ email });
  // existingUser == null if user not exists
  return existingUser;
};

const createUser = async (name, email, role, hashedPassword) => {
  const usersCollection = collections.users;
  let user = {
    name,
    email,
    role,
    hashedPassword,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  const userRes = await usersCollection().insertOne(user);
  // userRes: acknowledged, insertedId
  if (!userRes.acknowledged) {
    throw new Error("Failed to create user");
  }
  return {
    _id: userRes.insertedId,
    name,
    email,
    role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

export const authRepository = {
  findUser,
  createUser,
};
