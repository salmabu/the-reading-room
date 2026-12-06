import { catalogResponse } from '../backend/catalog.js';

export default {
  fetch(request) {
    return catalogResponse(request.method);
  },
};
