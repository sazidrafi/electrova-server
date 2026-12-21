import { ObjectId } from "mongodb";

const checkProductId = (id) => {
  return ObjectId.isValid(id);
};

export const productValidation = {
  checkProductId,
};
