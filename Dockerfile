# fakgun.io: builds a static page from README.md and serves it with nginx.
FROM node:22-alpine AS build
WORKDIR /src
RUN npm init -y >/dev/null && npm install --silent marked@15.0.12
COPY README.md ./
COPY site/ ./
RUN node build.mjs

FROM nginx:1.27-alpine
COPY --from=build /src/dist/ /usr/share/nginx/html/
EXPOSE 80
