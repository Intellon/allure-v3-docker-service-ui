ARG NODE_VERSION=24
ARG DEBIAN_RELEASE=trixie

######
FROM node:${NODE_VERSION}-${DEBIAN_RELEASE}-slim AS builder
ENV ROOT=/code
WORKDIR $ROOT
COPY ui $ROOT
RUN npm ci --no-audit --no-fund && \
    npm run build

######
FROM node:${NODE_VERSION}-${DEBIAN_RELEASE}-slim
ARG BUILD_DATE
ARG VERSION
ARG VCS_REF
LABEL org.opencontainers.image.title="Allure Docker Service UI" \
    org.opencontainers.image.description="UI Layer for Allure Docker Service container" \
    org.opencontainers.image.version=${VERSION} \
    org.opencontainers.image.created=${BUILD_DATE} \
    org.opencontainers.image.revision=${VCS_REF} \
    org.opencontainers.image.source="https://github.com/Intellon/allure-v3-docker-service-ui" \
    org.opencontainers.image.url="https://github.com/Intellon/allure-v3-docker-service-ui" \
    org.opencontainers.image.documentation="https://github.com/Intellon/allure-v3-docker-service-ui#readme" \
    org.opencontainers.image.licenses="Apache-2.0" \
    org.opencontainers.image.vendor="Intellon" \
    org.opencontainers.image.authors="Intellon <development@intellon.io>" \
    org.label-schema.build-date=${BUILD_DATE} \
    org.label-schema.docker.dockerfile="docker/Dockerfile" \
    org.label-schema.license="Apache-2.0" \
    org.label-schema.name="Allure Docker Service UI" \
    org.label-schema.version=${VERSION} \
    org.label-schema.description="UI Layer for Allure Docker Service container" \
    org.label-schema.url="https://allurereport.org/" \
    org.label-schema.vcs-ref=${VCS_REF} \
    org.label-schema.vcs-type="Git" \
    org.label-schema.vcs-url="https://github.com/Intellon/allure-v3-docker-service-ui" \
    authors="Intellon <development@intellon.io>"

RUN apt-get update && \
    apt-get install -y --no-install-recommends curl && \
    rm -rf /var/lib/apt/lists/*

ENV ROOT=/app

WORKDIR $ROOT
COPY --chown=node:node --from=builder /code/dist $ROOT/ui
COPY --chown=node:node server $ROOT/server
COPY --chown=node:node scripts $ROOT
COPY --chown=node:node ui/generate_env_file.sh $ROOT

RUN echo "${VERSION}" > $ROOT/ui/ui_version && \
    echo "ALLURE_DOCKER_SERVICE_UI_VERSION:" $(cat $ROOT/ui/ui_version) && \
    chmod +x $ROOT/*.sh && \
    npm ci --omit=dev --no-audit --no-fund --prefix $ROOT/server && \
    npm cache clean --force

RUN chown -R node:node $ROOT

ENV PORT=5252
EXPOSE $PORT

HEALTHCHECK --interval=10s --timeout=60s --retries=3 \
      CMD curl -f http://localhost:$PORT || exit 1

USER node

CMD $ROOT/run.sh
