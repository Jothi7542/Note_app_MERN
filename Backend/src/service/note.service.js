import { ObjectId } from "mongodb";
import { client, MONGO_DATABASE } from "../index.js";

const getAllNote = async () => {
  return await client
    .db(MONGO_DATABASE)
    .collection("note")
    .find({})
    .toArray();
};
 

const getNote = async () => {
    return await client
    .db(MONGO_DATABASE)
    .collection("note")
    .find({})
    .toArray();
}

const createNote = async () => {
    return await client
    .db(MONGO_DATABASE)
    .collection("note")
    .find({})
    .toArray();
}
const noteService ={
    createNote,
    getAllNote,
    getNote
}

export default noteService