ARG PROVIDER_IMAGE
FROM ${PROVIDER_IMAGE} AS identity-base
COPY start.mjs /app/integrated/start.mjs
CMD ["node", "/app/integrated/start.mjs"]

# The admin-only installer is a separate image; identity runtime gets no Docker
# binary or socket. Both exported images reuse the complete provider layers.
FROM docker:27-cli@sha256:851f91d241214e7c6db86513b270d58776379aacc5eb9c4a87e5b47115e3065c AS docker-tools
FROM identity-base AS installer
USER 0
COPY --from=docker-tools /usr/local/bin/docker /usr/local/bin/docker
COPY --from=docker-tools /usr/local/libexec/docker/cli-plugins/docker-compose /usr/local/libexec/docker/cli-plugins/docker-compose
COPY consumer-install.mjs install.mjs /opt/integrated-auth/
ENTRYPOINT ["node", "/opt/integrated-auth/consumer-install.mjs"]
CMD []

FROM identity-base AS identity
