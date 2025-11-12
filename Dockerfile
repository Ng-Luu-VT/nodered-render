FROM nodered/node-red:latest
# Cài module cho Function node (tùy bạn cần gì, demo dùng ajv + ajv-formats)
RUN npm i --prefix /data ajv ajv-formats
EXPOSE 1880
