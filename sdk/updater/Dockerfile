FROM node:24-alpine
RUN apk add --no-cache git gnupg docker-cli-compose util-linux
COPY updater.mjs github.mjs setup.mjs /usr/local/lib/product-updater/
RUN printf '#!/bin/sh\nexec node /usr/local/lib/product-updater/updater.mjs "$@"\n' > /usr/local/bin/update && chmod 755 /usr/local/bin/update
ENV GNUPGHOME=/trust
ENTRYPOINT ["/usr/local/bin/update"]
CMD ["update"]
