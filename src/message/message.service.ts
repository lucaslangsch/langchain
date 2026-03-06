import invoke from "../langchain/agent";

export interface CreateParams {
  message: string;
}

/**
 * Creates a new message by delegating to the repository.
 * @param params The parameters for the new message.
 * @returns The created message object.
 */
const createMessage = async (params: CreateParams) => {
  const { message } = params;
  return await invoke()
};

export default {
  createMessage
};
