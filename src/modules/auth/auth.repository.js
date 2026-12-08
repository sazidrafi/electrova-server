import { ObjectId } from "mongodb";
import { collections } from "../../config/db";

const findUser = async (email) => {};

const createUser = async (name, email, role, hashedPassword) => {
  console.log("createUser called");

  const usersCollection = collections.users;
  let user = {
    userId: new ObjectId(),
    name,
    email,
    role,
    hashedPassword,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const userRes = await usersCollection().insertOne(user);
  // userRes: acknowledged, insertedId

  const result = {
    _id: user.userId,
    name,
    email,
    role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
  return result;
};

export const authRepository = {
  findUser,
  createUser,
};
