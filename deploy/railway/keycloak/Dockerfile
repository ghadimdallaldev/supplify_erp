# Keycloak — Railway (all environments). Build context = repository root.
# Realm JSON is copied for `start --import-realm` (imports only if realm not in DB).
# `kc.sh build --db=postgres` runs at image build time; entrypoint rebuilds if cache served H2.
# DB vendor + health/metrics are build-time options; JDBC URL/credentials are runtime (entrypoint).
#
# Install psql via the UBI chroot and build the OTP provider against the server release.
FROM maven:3.9-eclipse-temurin-21 AS email-otp-build
COPY deploy/keycloak/providers/email-otp /workspace
RUN mvn -q -f /workspace/pom.xml -Dmaven.test.skip=true package

FROM registry.access.redhat.com/ubi9 AS ubi-micro-build
RUN mkdir -p /mnt/rootfs \
  && dnf install --installroot /mnt/rootfs postgresql \
       --releasever 9 --setopt install_weak_deps=false --nodocs -y \
  && dnf --installroot /mnt/rootfs clean all \
  && rpm --root /mnt/rootfs -e --nodeps setup

FROM quay.io/keycloak/keycloak:26.8.2-3

ARG REALM_EXPORT_FILE=deploy/keycloak/realm-export.json
ARG REALM_IMPORT_FILENAME=Supplify-realm.json
# Build-time only; override per env via railway.json buildArgs.
ARG KC_METRICS_ENABLED=false
# Bump to invalidate Railway Docker layer cache when build logic changes.
ARG KEYCLOAK_BUILD_ID=postgres-v12-local-cache

COPY ${REALM_EXPORT_FILE} /opt/keycloak/data/import/${REALM_IMPORT_FILENAME}
COPY --from=email-otp-build /workspace/target/email-otp-1.0.0.jar /opt/keycloak/providers/email-otp.jar
RUN test -s "/opt/keycloak/data/import/${REALM_IMPORT_FILENAME}" && test -s /opt/keycloak/providers/email-otp.jar

COPY deploy/railway/keycloak/railway-entrypoint.sh /opt/keycloak/bin/railway-entrypoint.sh

USER root
COPY --from=ubi-micro-build /mnt/rootfs /
RUN chmod +x /opt/keycloak/bin/railway-entrypoint.sh
USER 1000

# kc.db is fixed at build time. Without --db=postgres the optimized image defaults to H2.
# The build persists options separately from keycloak.conf.
# --cache=local: Railway runs a single Keycloak replica. The default clustered cache
# (JGroups discovery through the database) made a new deployment try to join the previous,
# still-registered container; when that one was asleep the new node declared split-brain,
# stayed unready and the deploy failed its health check (preprod, 2026-12-08).
RUN echo "Keycloak build id: ${KEYCLOAK_BUILD_ID}" \
  && /opt/keycloak/bin/kc.sh build \
       --db=postgres \
       --cache=local \
       --health-enabled=true \
       --http-management-health-enabled=false \
       --metrics-enabled="${KC_METRICS_ENABLED}" \
  && echo "Keycloak postgres build complete"

ENTRYPOINT ["/opt/keycloak/bin/railway-entrypoint.sh"]
