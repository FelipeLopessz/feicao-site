import { handleShippingRequest } from "../server/shipping-core";

export default {
  fetch(request: Request) {
    return handleShippingRequest(request, process.env);
  },
};
