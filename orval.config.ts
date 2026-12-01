import { defineConfig } from "orval";

export default defineConfig({
  devlog: {
    input: {
      target: "./public/swagger/openapi.json",
      unsafeDisableValidation: true,
    },
    output: {
      target: "./src/shared//api/generated/endpoints.ts",
      schemas: "./src/shared/api/generated/models",
      mode: "tags-split",
      client: "react-query",
      httpClient: "axios",
      indexFiles: true,

      override: {
        mutator: {
          path: "./src/shared/api/custom-instance.ts",
          name: "customInstance",
        },
        requestOptions: {},
      },
    },
  },
});
