#!/bin/sh
vault status
vault operator init \
    -key-shares=3 \
    -key-threshold=2
vault operator unseal
vault operator unseal
vault login
vault secrets enable -path=bam kv-v