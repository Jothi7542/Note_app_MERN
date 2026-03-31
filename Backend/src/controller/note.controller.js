import noteServices from "../service/note.service.js";
import { StatusCodes } from "http-status-codes";

const getNote = async (request, response) => {
  const data = await noteServices.getAllnote();
  if (data.length == 0)
    return response.status(StatusCodes.BAD_REQUEST).json(data);
  else return response.status(StatusCodes.OK).json(data);
};


const createNote = async (request, response) => {
  const payload = request.body;
  console.log(payload);
 
  const insertStatus = await noteServices.createNote(payload);
  console.log(insertStatus);
  if (insertStatus.acknowledged === false) {
  
    return response.status(StatusCodes.BAD_REQUEST).json({
      message: "Failed to Create note",
    });
  } else {
   
    return response.status(StatusCodes.OK).json({
      message: "note created successfully",
      id: insertStatus.insertedId,
    });
  }
};

const noteController = {
  getNote,
  createNote,
};

export default noteController;