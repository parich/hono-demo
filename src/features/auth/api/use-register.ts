import { client } from "@/lib/rpc";
import { useMutation } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";

type ResponseType = InferResponseType<
  (typeof client.api.authen.register)["$post"]
>;

type RequestType = InferRequestType<
  (typeof client.api.authen.register)["$post"]
>;

export const useRegister = () => {
  const mutation = useMutation<ResponseType, Error, RequestType>({
    mutationFn: async ({ json }) => {
      const response = await client.api.authen.register["$post"]({ json });
      return await response.json();
    },
    mutationKey: ["register"],
  });
  return mutation;
};
