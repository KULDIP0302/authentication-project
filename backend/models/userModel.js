import { randomUUID } from "crypto";

const users = [];

//find user by email
export const findUserByEmail = (email) => {
  return users.find((user) => user.email === email);
};

//find user by id
export const findUserbyId = (id) => {
  return users.find((user) => user.id === id);
};

//create user
export const createUser = (data) => {
  if (findUserByEmail(data.email)) {
    return null;
  }
  const newUser = {
    id: randomUUID(),
    name: data.name,
    email: data.email,
    password: data.password,
    role: "user",
  };
  users.push(newUser);
  return newUser;
};
