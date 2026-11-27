-- Runs once on an empty data directory.
-- Control-plane database: users, workspaces registry, roles, tokens, audit.
CREATE DATABASE muhand_control;

-- Workspace databases are created later by the provisioner, never here.
-- Lock down the default: no role may connect to a database unless granted.
REVOKE CONNECT ON DATABASE muhand_control FROM PUBLIC;
REVOKE CONNECT ON DATABASE postgres FROM PUBLIC;
