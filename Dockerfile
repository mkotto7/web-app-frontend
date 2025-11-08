FROM node:latest as build-stage
WORKDIR /app
COPY package*.json ./
run npm ci
copy ..
run npm run build

from nginx:alpine
copy --from=build-stage /app/dist /usr/share/nginx/html
expose 80
CMD["NGINX", "-g", "daemon off;"]
