import os
import time
import logging
import shutil

class ForensicVault:
    VAULT_DIR = "/content/forensic_vault"
    AUDIT_LOG = f"{VAULT_DIR}/audit.log"
    
    @classmethod
    def log(cls, action, target, status, details=""):
        os.makedirs(cls.VAULT_DIR, exist_ok=True)
        with open(cls.AUDIT_LOG, "a") as f:
            f.write(f"[{time.ctime()}] {action} | {target} | {status} | {details}\n")

    @classmethod
    def sanitize(cls):
        if os.path.exists(cls.VAULT_DIR):
            shutil.rmtree(cls.VAULT_DIR)
            os.makedirs(cls.VAULT_DIR, exist_ok=True)
            return True
        return False
