import { z } from "zod";
export declare const verifyCheckIdSchema: z.ZodEnum<["manifest_present", "verify_md_present", "file_integrity", "event_hash", "merkle_inclusion", "proofs_present", "trust_present", "completion_consistency", "anchor_fields"]>;
export declare const verifyCheckResultSchema: z.ZodObject<{
    id: z.ZodEnum<["manifest_present", "verify_md_present", "file_integrity", "event_hash", "merkle_inclusion", "proofs_present", "trust_present", "completion_consistency", "anchor_fields"]>;
    passed: z.ZodBoolean;
    detail: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
    passed: boolean;
    detail: string;
}, {
    id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
    passed: boolean;
    detail: string;
}>;
export declare const packEventRecordSchema: z.ZodObject<{
    event_id: z.ZodString;
    payload: z.ZodObject<{
        event_type: z.ZodString;
        actor: z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            type: z.ZodEnum<["user", "system", "admin", "service"]>;
            email: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            type: "user" | "system" | "admin" | "service";
            email?: string | undefined;
        }, {
            id: string;
            type: "user" | "system" | "admin" | "service";
            email?: string | undefined;
        }>>;
        action: z.ZodString;
        resource: z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            type: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
            type: string;
        }, {
            id: string;
            type: string;
        }>>;
        timestamp: z.ZodString;
        metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, "strip", z.ZodTypeAny, {
        event_type: string;
        action: string;
        timestamp: string;
        actor?: {
            id: string;
            type: "user" | "system" | "admin" | "service";
            email?: string | undefined;
        } | undefined;
        resource?: {
            id: string;
            type: string;
        } | undefined;
        metadata?: Record<string, unknown> | undefined;
    }, {
        event_type: string;
        action: string;
        timestamp: string;
        actor?: {
            id: string;
            type: "user" | "system" | "admin" | "service";
            email?: string | undefined;
        } | undefined;
        resource?: {
            id: string;
            type: string;
        } | undefined;
        metadata?: Record<string, unknown> | undefined;
    }>;
    event_hash: z.ZodString;
    event_signature: z.ZodOptional<z.ZodString>;
    event_signature_key_id: z.ZodOptional<z.ZodString>;
    batch_id: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    event_hash: string;
    event_id: string;
    payload: {
        event_type: string;
        action: string;
        timestamp: string;
        actor?: {
            id: string;
            type: "user" | "system" | "admin" | "service";
            email?: string | undefined;
        } | undefined;
        resource?: {
            id: string;
            type: string;
        } | undefined;
        metadata?: Record<string, unknown> | undefined;
    };
    batch_id?: string | undefined;
    event_signature?: string | undefined;
    event_signature_key_id?: string | undefined;
}, {
    event_hash: string;
    event_id: string;
    payload: {
        event_type: string;
        action: string;
        timestamp: string;
        actor?: {
            id: string;
            type: "user" | "system" | "admin" | "service";
            email?: string | undefined;
        } | undefined;
        resource?: {
            id: string;
            type: string;
        } | undefined;
        metadata?: Record<string, unknown> | undefined;
    };
    batch_id?: string | undefined;
    event_signature?: string | undefined;
    event_signature_key_id?: string | undefined;
}>;
export declare const packEventProofSchema: z.ZodObject<{
    event_id: z.ZodString;
    event_hash: z.ZodString;
    merkle_root: z.ZodString;
    proof: z.ZodArray<z.ZodObject<{
        position: z.ZodEnum<["left", "right"]>;
        hash: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        position: "left" | "right";
        hash: string;
    }, {
        position: "left" | "right";
        hash: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    event_hash: string;
    event_id: string;
    merkle_root: string;
    proof: {
        position: "left" | "right";
        hash: string;
    }[];
}, {
    event_hash: string;
    event_id: string;
    merkle_root: string;
    proof: {
        position: "left" | "right";
        hash: string;
    }[];
}>;
export declare const packTrustMaterialSchema: z.ZodObject<{
    platform_keys: z.ZodOptional<z.ZodArray<z.ZodObject<{
        key_id: z.ZodString;
        public_key_pem: z.ZodOptional<z.ZodString>;
        note: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        key_id: string;
        public_key_pem?: string | undefined;
        note?: string | undefined;
    }, {
        key_id: string;
        public_key_pem?: string | undefined;
        note?: string | undefined;
    }>, "many">>;
    anchor: z.ZodOptional<z.ZodObject<{
        chain: z.ZodOptional<z.ZodString>;
        contract_address: z.ZodOptional<z.ZodString>;
        transaction_hash: z.ZodOptional<z.ZodString>;
        batch_id: z.ZodOptional<z.ZodString>;
        merkle_root: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        batch_id?: string | undefined;
        merkle_root?: string | undefined;
        chain?: string | undefined;
        contract_address?: string | undefined;
        transaction_hash?: string | undefined;
    }, {
        batch_id?: string | undefined;
        merkle_root?: string | undefined;
        chain?: string | undefined;
        contract_address?: string | undefined;
        transaction_hash?: string | undefined;
    }>>;
    pack_mode: z.ZodEnum<["crypto_log", "crypto_log_anchored"]>;
}, "strip", z.ZodTypeAny, {
    pack_mode: "crypto_log" | "crypto_log_anchored";
    platform_keys?: {
        key_id: string;
        public_key_pem?: string | undefined;
        note?: string | undefined;
    }[] | undefined;
    anchor?: {
        batch_id?: string | undefined;
        merkle_root?: string | undefined;
        chain?: string | undefined;
        contract_address?: string | undefined;
        transaction_hash?: string | undefined;
    } | undefined;
}, {
    pack_mode: "crypto_log" | "crypto_log_anchored";
    platform_keys?: {
        key_id: string;
        public_key_pem?: string | undefined;
        note?: string | undefined;
    }[] | undefined;
    anchor?: {
        batch_id?: string | undefined;
        merkle_root?: string | undefined;
        chain?: string | undefined;
        contract_address?: string | undefined;
        transaction_hash?: string | undefined;
    } | undefined;
}>;
export declare const packCompletionSchema: z.ZodObject<{
    completion_key: z.ZodString;
    steps_observed: z.ZodArray<z.ZodString, "many">;
    steps_missing: z.ZodArray<z.ZodString, "many">;
    complete: z.ZodBoolean;
    policy_id: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    completion_key: string;
    steps_observed: string[];
    steps_missing: string[];
    complete: boolean;
    policy_id?: string | undefined;
}, {
    completion_key: string;
    steps_observed: string[];
    steps_missing: string[];
    complete: boolean;
    policy_id?: string | undefined;
}>;
export declare const packManifestFileSchema: z.ZodObject<{
    path: z.ZodString;
    sha256: z.ZodString;
}, "strip", z.ZodTypeAny, {
    path: string;
    sha256: string;
}, {
    path: string;
    sha256: string;
}>;
export declare const packManifestSchema: z.ZodObject<{
    pack_id: z.ZodString;
    pack_version: z.ZodLiteral<"1.0">;
    created_at: z.ZodString;
    tenant_id: z.ZodOptional<z.ZodString>;
    system_id: z.ZodOptional<z.ZodString>;
    regime: z.ZodOptional<z.ZodString>;
    files: z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        sha256: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
        sha256: string;
    }, {
        path: string;
        sha256: string;
    }>, "many">;
    event_count: z.ZodNumber;
    merkle_root: z.ZodString;
    batch_id: z.ZodString;
    ai_act_actions: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    batch_id: string;
    merkle_root: string;
    pack_id: string;
    pack_version: "1.0";
    created_at: string;
    files: {
        path: string;
        sha256: string;
    }[];
    event_count: number;
    ai_act_actions: string[];
    regime?: string | undefined;
    system_id?: string | undefined;
    tenant_id?: string | undefined;
}, {
    batch_id: string;
    merkle_root: string;
    pack_id: string;
    pack_version: "1.0";
    created_at: string;
    files: {
        path: string;
        sha256: string;
    }[];
    event_count: number;
    ai_act_actions: string[];
    regime?: string | undefined;
    system_id?: string | undefined;
    tenant_id?: string | undefined;
}>;
export declare const evidencePackSchema: z.ZodObject<{
    manifest: z.ZodObject<{
        pack_id: z.ZodString;
        pack_version: z.ZodLiteral<"1.0">;
        created_at: z.ZodString;
        tenant_id: z.ZodOptional<z.ZodString>;
        system_id: z.ZodOptional<z.ZodString>;
        regime: z.ZodOptional<z.ZodString>;
        files: z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            sha256: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            path: string;
            sha256: string;
        }, {
            path: string;
            sha256: string;
        }>, "many">;
        event_count: z.ZodNumber;
        merkle_root: z.ZodString;
        batch_id: z.ZodString;
        ai_act_actions: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        batch_id: string;
        merkle_root: string;
        pack_id: string;
        pack_version: "1.0";
        created_at: string;
        files: {
            path: string;
            sha256: string;
        }[];
        event_count: number;
        ai_act_actions: string[];
        regime?: string | undefined;
        system_id?: string | undefined;
        tenant_id?: string | undefined;
    }, {
        batch_id: string;
        merkle_root: string;
        pack_id: string;
        pack_version: "1.0";
        created_at: string;
        files: {
            path: string;
            sha256: string;
        }[];
        event_count: number;
        ai_act_actions: string[];
        regime?: string | undefined;
        system_id?: string | undefined;
        tenant_id?: string | undefined;
    }>;
    events: z.ZodArray<z.ZodObject<{
        event_id: z.ZodString;
        payload: z.ZodObject<{
            event_type: z.ZodString;
            actor: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                type: z.ZodEnum<["user", "system", "admin", "service"]>;
                email: z.ZodOptional<z.ZodString>;
            }, "strip", z.ZodTypeAny, {
                id: string;
                type: "user" | "system" | "admin" | "service";
                email?: string | undefined;
            }, {
                id: string;
                type: "user" | "system" | "admin" | "service";
                email?: string | undefined;
            }>>;
            action: z.ZodString;
            resource: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                type: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                id: string;
                type: string;
            }, {
                id: string;
                type: string;
            }>>;
            timestamp: z.ZodString;
            metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        }, "strip", z.ZodTypeAny, {
            event_type: string;
            action: string;
            timestamp: string;
            actor?: {
                id: string;
                type: "user" | "system" | "admin" | "service";
                email?: string | undefined;
            } | undefined;
            resource?: {
                id: string;
                type: string;
            } | undefined;
            metadata?: Record<string, unknown> | undefined;
        }, {
            event_type: string;
            action: string;
            timestamp: string;
            actor?: {
                id: string;
                type: "user" | "system" | "admin" | "service";
                email?: string | undefined;
            } | undefined;
            resource?: {
                id: string;
                type: string;
            } | undefined;
            metadata?: Record<string, unknown> | undefined;
        }>;
        event_hash: z.ZodString;
        event_signature: z.ZodOptional<z.ZodString>;
        event_signature_key_id: z.ZodOptional<z.ZodString>;
        batch_id: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        event_hash: string;
        event_id: string;
        payload: {
            event_type: string;
            action: string;
            timestamp: string;
            actor?: {
                id: string;
                type: "user" | "system" | "admin" | "service";
                email?: string | undefined;
            } | undefined;
            resource?: {
                id: string;
                type: string;
            } | undefined;
            metadata?: Record<string, unknown> | undefined;
        };
        batch_id?: string | undefined;
        event_signature?: string | undefined;
        event_signature_key_id?: string | undefined;
    }, {
        event_hash: string;
        event_id: string;
        payload: {
            event_type: string;
            action: string;
            timestamp: string;
            actor?: {
                id: string;
                type: "user" | "system" | "admin" | "service";
                email?: string | undefined;
            } | undefined;
            resource?: {
                id: string;
                type: string;
            } | undefined;
            metadata?: Record<string, unknown> | undefined;
        };
        batch_id?: string | undefined;
        event_signature?: string | undefined;
        event_signature_key_id?: string | undefined;
    }>, "many">;
    proofs: z.ZodArray<z.ZodObject<{
        event_id: z.ZodString;
        event_hash: z.ZodString;
        merkle_root: z.ZodString;
        proof: z.ZodArray<z.ZodObject<{
            position: z.ZodEnum<["left", "right"]>;
            hash: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            position: "left" | "right";
            hash: string;
        }, {
            position: "left" | "right";
            hash: string;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        event_hash: string;
        event_id: string;
        merkle_root: string;
        proof: {
            position: "left" | "right";
            hash: string;
        }[];
    }, {
        event_hash: string;
        event_id: string;
        merkle_root: string;
        proof: {
            position: "left" | "right";
            hash: string;
        }[];
    }>, "many">;
    trust: z.ZodObject<{
        platform_keys: z.ZodOptional<z.ZodArray<z.ZodObject<{
            key_id: z.ZodString;
            public_key_pem: z.ZodOptional<z.ZodString>;
            note: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            key_id: string;
            public_key_pem?: string | undefined;
            note?: string | undefined;
        }, {
            key_id: string;
            public_key_pem?: string | undefined;
            note?: string | undefined;
        }>, "many">>;
        anchor: z.ZodOptional<z.ZodObject<{
            chain: z.ZodOptional<z.ZodString>;
            contract_address: z.ZodOptional<z.ZodString>;
            transaction_hash: z.ZodOptional<z.ZodString>;
            batch_id: z.ZodOptional<z.ZodString>;
            merkle_root: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            batch_id?: string | undefined;
            merkle_root?: string | undefined;
            chain?: string | undefined;
            contract_address?: string | undefined;
            transaction_hash?: string | undefined;
        }, {
            batch_id?: string | undefined;
            merkle_root?: string | undefined;
            chain?: string | undefined;
            contract_address?: string | undefined;
            transaction_hash?: string | undefined;
        }>>;
        pack_mode: z.ZodEnum<["crypto_log", "crypto_log_anchored"]>;
    }, "strip", z.ZodTypeAny, {
        pack_mode: "crypto_log" | "crypto_log_anchored";
        platform_keys?: {
            key_id: string;
            public_key_pem?: string | undefined;
            note?: string | undefined;
        }[] | undefined;
        anchor?: {
            batch_id?: string | undefined;
            merkle_root?: string | undefined;
            chain?: string | undefined;
            contract_address?: string | undefined;
            transaction_hash?: string | undefined;
        } | undefined;
    }, {
        pack_mode: "crypto_log" | "crypto_log_anchored";
        platform_keys?: {
            key_id: string;
            public_key_pem?: string | undefined;
            note?: string | undefined;
        }[] | undefined;
        anchor?: {
            batch_id?: string | undefined;
            merkle_root?: string | undefined;
            chain?: string | undefined;
            contract_address?: string | undefined;
            transaction_hash?: string | undefined;
        } | undefined;
    }>;
    completion: z.ZodOptional<z.ZodObject<{
        completion_key: z.ZodString;
        steps_observed: z.ZodArray<z.ZodString, "many">;
        steps_missing: z.ZodArray<z.ZodString, "many">;
        complete: z.ZodBoolean;
        policy_id: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        completion_key: string;
        steps_observed: string[];
        steps_missing: string[];
        complete: boolean;
        policy_id?: string | undefined;
    }, {
        completion_key: string;
        steps_observed: string[];
        steps_missing: string[];
        complete: boolean;
        policy_id?: string | undefined;
    }>>;
    verify_md: z.ZodString;
}, "strip", z.ZodTypeAny, {
    manifest: {
        batch_id: string;
        merkle_root: string;
        pack_id: string;
        pack_version: "1.0";
        created_at: string;
        files: {
            path: string;
            sha256: string;
        }[];
        event_count: number;
        ai_act_actions: string[];
        regime?: string | undefined;
        system_id?: string | undefined;
        tenant_id?: string | undefined;
    };
    events: {
        event_hash: string;
        event_id: string;
        payload: {
            event_type: string;
            action: string;
            timestamp: string;
            actor?: {
                id: string;
                type: "user" | "system" | "admin" | "service";
                email?: string | undefined;
            } | undefined;
            resource?: {
                id: string;
                type: string;
            } | undefined;
            metadata?: Record<string, unknown> | undefined;
        };
        batch_id?: string | undefined;
        event_signature?: string | undefined;
        event_signature_key_id?: string | undefined;
    }[];
    proofs: {
        event_hash: string;
        event_id: string;
        merkle_root: string;
        proof: {
            position: "left" | "right";
            hash: string;
        }[];
    }[];
    trust: {
        pack_mode: "crypto_log" | "crypto_log_anchored";
        platform_keys?: {
            key_id: string;
            public_key_pem?: string | undefined;
            note?: string | undefined;
        }[] | undefined;
        anchor?: {
            batch_id?: string | undefined;
            merkle_root?: string | undefined;
            chain?: string | undefined;
            contract_address?: string | undefined;
            transaction_hash?: string | undefined;
        } | undefined;
    };
    verify_md: string;
    completion?: {
        completion_key: string;
        steps_observed: string[];
        steps_missing: string[];
        complete: boolean;
        policy_id?: string | undefined;
    } | undefined;
}, {
    manifest: {
        batch_id: string;
        merkle_root: string;
        pack_id: string;
        pack_version: "1.0";
        created_at: string;
        files: {
            path: string;
            sha256: string;
        }[];
        event_count: number;
        ai_act_actions: string[];
        regime?: string | undefined;
        system_id?: string | undefined;
        tenant_id?: string | undefined;
    };
    events: {
        event_hash: string;
        event_id: string;
        payload: {
            event_type: string;
            action: string;
            timestamp: string;
            actor?: {
                id: string;
                type: "user" | "system" | "admin" | "service";
                email?: string | undefined;
            } | undefined;
            resource?: {
                id: string;
                type: string;
            } | undefined;
            metadata?: Record<string, unknown> | undefined;
        };
        batch_id?: string | undefined;
        event_signature?: string | undefined;
        event_signature_key_id?: string | undefined;
    }[];
    proofs: {
        event_hash: string;
        event_id: string;
        merkle_root: string;
        proof: {
            position: "left" | "right";
            hash: string;
        }[];
    }[];
    trust: {
        pack_mode: "crypto_log" | "crypto_log_anchored";
        platform_keys?: {
            key_id: string;
            public_key_pem?: string | undefined;
            note?: string | undefined;
        }[] | undefined;
        anchor?: {
            batch_id?: string | undefined;
            merkle_root?: string | undefined;
            chain?: string | undefined;
            contract_address?: string | undefined;
            transaction_hash?: string | undefined;
        } | undefined;
    };
    verify_md: string;
    completion?: {
        completion_key: string;
        steps_observed: string[];
        steps_missing: string[];
        complete: boolean;
        policy_id?: string | undefined;
    } | undefined;
}>;
export declare const verifyEvidencePackRequestSchema: z.ZodObject<{
    pack: z.ZodObject<{
        manifest: z.ZodObject<{
            pack_id: z.ZodString;
            pack_version: z.ZodLiteral<"1.0">;
            created_at: z.ZodString;
            tenant_id: z.ZodOptional<z.ZodString>;
            system_id: z.ZodOptional<z.ZodString>;
            regime: z.ZodOptional<z.ZodString>;
            files: z.ZodArray<z.ZodObject<{
                path: z.ZodString;
                sha256: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                path: string;
                sha256: string;
            }, {
                path: string;
                sha256: string;
            }>, "many">;
            event_count: z.ZodNumber;
            merkle_root: z.ZodString;
            batch_id: z.ZodString;
            ai_act_actions: z.ZodArray<z.ZodString, "many">;
        }, "strip", z.ZodTypeAny, {
            batch_id: string;
            merkle_root: string;
            pack_id: string;
            pack_version: "1.0";
            created_at: string;
            files: {
                path: string;
                sha256: string;
            }[];
            event_count: number;
            ai_act_actions: string[];
            regime?: string | undefined;
            system_id?: string | undefined;
            tenant_id?: string | undefined;
        }, {
            batch_id: string;
            merkle_root: string;
            pack_id: string;
            pack_version: "1.0";
            created_at: string;
            files: {
                path: string;
                sha256: string;
            }[];
            event_count: number;
            ai_act_actions: string[];
            regime?: string | undefined;
            system_id?: string | undefined;
            tenant_id?: string | undefined;
        }>;
        events: z.ZodArray<z.ZodObject<{
            event_id: z.ZodString;
            payload: z.ZodObject<{
                event_type: z.ZodString;
                actor: z.ZodOptional<z.ZodObject<{
                    id: z.ZodString;
                    type: z.ZodEnum<["user", "system", "admin", "service"]>;
                    email: z.ZodOptional<z.ZodString>;
                }, "strip", z.ZodTypeAny, {
                    id: string;
                    type: "user" | "system" | "admin" | "service";
                    email?: string | undefined;
                }, {
                    id: string;
                    type: "user" | "system" | "admin" | "service";
                    email?: string | undefined;
                }>>;
                action: z.ZodString;
                resource: z.ZodOptional<z.ZodObject<{
                    id: z.ZodString;
                    type: z.ZodString;
                }, "strip", z.ZodTypeAny, {
                    id: string;
                    type: string;
                }, {
                    id: string;
                    type: string;
                }>>;
                timestamp: z.ZodString;
                metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            }, "strip", z.ZodTypeAny, {
                event_type: string;
                action: string;
                timestamp: string;
                actor?: {
                    id: string;
                    type: "user" | "system" | "admin" | "service";
                    email?: string | undefined;
                } | undefined;
                resource?: {
                    id: string;
                    type: string;
                } | undefined;
                metadata?: Record<string, unknown> | undefined;
            }, {
                event_type: string;
                action: string;
                timestamp: string;
                actor?: {
                    id: string;
                    type: "user" | "system" | "admin" | "service";
                    email?: string | undefined;
                } | undefined;
                resource?: {
                    id: string;
                    type: string;
                } | undefined;
                metadata?: Record<string, unknown> | undefined;
            }>;
            event_hash: z.ZodString;
            event_signature: z.ZodOptional<z.ZodString>;
            event_signature_key_id: z.ZodOptional<z.ZodString>;
            batch_id: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            event_hash: string;
            event_id: string;
            payload: {
                event_type: string;
                action: string;
                timestamp: string;
                actor?: {
                    id: string;
                    type: "user" | "system" | "admin" | "service";
                    email?: string | undefined;
                } | undefined;
                resource?: {
                    id: string;
                    type: string;
                } | undefined;
                metadata?: Record<string, unknown> | undefined;
            };
            batch_id?: string | undefined;
            event_signature?: string | undefined;
            event_signature_key_id?: string | undefined;
        }, {
            event_hash: string;
            event_id: string;
            payload: {
                event_type: string;
                action: string;
                timestamp: string;
                actor?: {
                    id: string;
                    type: "user" | "system" | "admin" | "service";
                    email?: string | undefined;
                } | undefined;
                resource?: {
                    id: string;
                    type: string;
                } | undefined;
                metadata?: Record<string, unknown> | undefined;
            };
            batch_id?: string | undefined;
            event_signature?: string | undefined;
            event_signature_key_id?: string | undefined;
        }>, "many">;
        proofs: z.ZodArray<z.ZodObject<{
            event_id: z.ZodString;
            event_hash: z.ZodString;
            merkle_root: z.ZodString;
            proof: z.ZodArray<z.ZodObject<{
                position: z.ZodEnum<["left", "right"]>;
                hash: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                position: "left" | "right";
                hash: string;
            }, {
                position: "left" | "right";
                hash: string;
            }>, "many">;
        }, "strip", z.ZodTypeAny, {
            event_hash: string;
            event_id: string;
            merkle_root: string;
            proof: {
                position: "left" | "right";
                hash: string;
            }[];
        }, {
            event_hash: string;
            event_id: string;
            merkle_root: string;
            proof: {
                position: "left" | "right";
                hash: string;
            }[];
        }>, "many">;
        trust: z.ZodObject<{
            platform_keys: z.ZodOptional<z.ZodArray<z.ZodObject<{
                key_id: z.ZodString;
                public_key_pem: z.ZodOptional<z.ZodString>;
                note: z.ZodOptional<z.ZodString>;
            }, "strip", z.ZodTypeAny, {
                key_id: string;
                public_key_pem?: string | undefined;
                note?: string | undefined;
            }, {
                key_id: string;
                public_key_pem?: string | undefined;
                note?: string | undefined;
            }>, "many">>;
            anchor: z.ZodOptional<z.ZodObject<{
                chain: z.ZodOptional<z.ZodString>;
                contract_address: z.ZodOptional<z.ZodString>;
                transaction_hash: z.ZodOptional<z.ZodString>;
                batch_id: z.ZodOptional<z.ZodString>;
                merkle_root: z.ZodOptional<z.ZodString>;
            }, "strip", z.ZodTypeAny, {
                batch_id?: string | undefined;
                merkle_root?: string | undefined;
                chain?: string | undefined;
                contract_address?: string | undefined;
                transaction_hash?: string | undefined;
            }, {
                batch_id?: string | undefined;
                merkle_root?: string | undefined;
                chain?: string | undefined;
                contract_address?: string | undefined;
                transaction_hash?: string | undefined;
            }>>;
            pack_mode: z.ZodEnum<["crypto_log", "crypto_log_anchored"]>;
        }, "strip", z.ZodTypeAny, {
            pack_mode: "crypto_log" | "crypto_log_anchored";
            platform_keys?: {
                key_id: string;
                public_key_pem?: string | undefined;
                note?: string | undefined;
            }[] | undefined;
            anchor?: {
                batch_id?: string | undefined;
                merkle_root?: string | undefined;
                chain?: string | undefined;
                contract_address?: string | undefined;
                transaction_hash?: string | undefined;
            } | undefined;
        }, {
            pack_mode: "crypto_log" | "crypto_log_anchored";
            platform_keys?: {
                key_id: string;
                public_key_pem?: string | undefined;
                note?: string | undefined;
            }[] | undefined;
            anchor?: {
                batch_id?: string | undefined;
                merkle_root?: string | undefined;
                chain?: string | undefined;
                contract_address?: string | undefined;
                transaction_hash?: string | undefined;
            } | undefined;
        }>;
        completion: z.ZodOptional<z.ZodObject<{
            completion_key: z.ZodString;
            steps_observed: z.ZodArray<z.ZodString, "many">;
            steps_missing: z.ZodArray<z.ZodString, "many">;
            complete: z.ZodBoolean;
            policy_id: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            completion_key: string;
            steps_observed: string[];
            steps_missing: string[];
            complete: boolean;
            policy_id?: string | undefined;
        }, {
            completion_key: string;
            steps_observed: string[];
            steps_missing: string[];
            complete: boolean;
            policy_id?: string | undefined;
        }>>;
        verify_md: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        manifest: {
            batch_id: string;
            merkle_root: string;
            pack_id: string;
            pack_version: "1.0";
            created_at: string;
            files: {
                path: string;
                sha256: string;
            }[];
            event_count: number;
            ai_act_actions: string[];
            regime?: string | undefined;
            system_id?: string | undefined;
            tenant_id?: string | undefined;
        };
        events: {
            event_hash: string;
            event_id: string;
            payload: {
                event_type: string;
                action: string;
                timestamp: string;
                actor?: {
                    id: string;
                    type: "user" | "system" | "admin" | "service";
                    email?: string | undefined;
                } | undefined;
                resource?: {
                    id: string;
                    type: string;
                } | undefined;
                metadata?: Record<string, unknown> | undefined;
            };
            batch_id?: string | undefined;
            event_signature?: string | undefined;
            event_signature_key_id?: string | undefined;
        }[];
        proofs: {
            event_hash: string;
            event_id: string;
            merkle_root: string;
            proof: {
                position: "left" | "right";
                hash: string;
            }[];
        }[];
        trust: {
            pack_mode: "crypto_log" | "crypto_log_anchored";
            platform_keys?: {
                key_id: string;
                public_key_pem?: string | undefined;
                note?: string | undefined;
            }[] | undefined;
            anchor?: {
                batch_id?: string | undefined;
                merkle_root?: string | undefined;
                chain?: string | undefined;
                contract_address?: string | undefined;
                transaction_hash?: string | undefined;
            } | undefined;
        };
        verify_md: string;
        completion?: {
            completion_key: string;
            steps_observed: string[];
            steps_missing: string[];
            complete: boolean;
            policy_id?: string | undefined;
        } | undefined;
    }, {
        manifest: {
            batch_id: string;
            merkle_root: string;
            pack_id: string;
            pack_version: "1.0";
            created_at: string;
            files: {
                path: string;
                sha256: string;
            }[];
            event_count: number;
            ai_act_actions: string[];
            regime?: string | undefined;
            system_id?: string | undefined;
            tenant_id?: string | undefined;
        };
        events: {
            event_hash: string;
            event_id: string;
            payload: {
                event_type: string;
                action: string;
                timestamp: string;
                actor?: {
                    id: string;
                    type: "user" | "system" | "admin" | "service";
                    email?: string | undefined;
                } | undefined;
                resource?: {
                    id: string;
                    type: string;
                } | undefined;
                metadata?: Record<string, unknown> | undefined;
            };
            batch_id?: string | undefined;
            event_signature?: string | undefined;
            event_signature_key_id?: string | undefined;
        }[];
        proofs: {
            event_hash: string;
            event_id: string;
            merkle_root: string;
            proof: {
                position: "left" | "right";
                hash: string;
            }[];
        }[];
        trust: {
            pack_mode: "crypto_log" | "crypto_log_anchored";
            platform_keys?: {
                key_id: string;
                public_key_pem?: string | undefined;
                note?: string | undefined;
            }[] | undefined;
            anchor?: {
                batch_id?: string | undefined;
                merkle_root?: string | undefined;
                chain?: string | undefined;
                contract_address?: string | undefined;
                transaction_hash?: string | undefined;
            } | undefined;
        };
        verify_md: string;
        completion?: {
            completion_key: string;
            steps_observed: string[];
            steps_missing: string[];
            complete: boolean;
            policy_id?: string | undefined;
        } | undefined;
    }>;
    lookup_anchor: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    pack: {
        manifest: {
            batch_id: string;
            merkle_root: string;
            pack_id: string;
            pack_version: "1.0";
            created_at: string;
            files: {
                path: string;
                sha256: string;
            }[];
            event_count: number;
            ai_act_actions: string[];
            regime?: string | undefined;
            system_id?: string | undefined;
            tenant_id?: string | undefined;
        };
        events: {
            event_hash: string;
            event_id: string;
            payload: {
                event_type: string;
                action: string;
                timestamp: string;
                actor?: {
                    id: string;
                    type: "user" | "system" | "admin" | "service";
                    email?: string | undefined;
                } | undefined;
                resource?: {
                    id: string;
                    type: string;
                } | undefined;
                metadata?: Record<string, unknown> | undefined;
            };
            batch_id?: string | undefined;
            event_signature?: string | undefined;
            event_signature_key_id?: string | undefined;
        }[];
        proofs: {
            event_hash: string;
            event_id: string;
            merkle_root: string;
            proof: {
                position: "left" | "right";
                hash: string;
            }[];
        }[];
        trust: {
            pack_mode: "crypto_log" | "crypto_log_anchored";
            platform_keys?: {
                key_id: string;
                public_key_pem?: string | undefined;
                note?: string | undefined;
            }[] | undefined;
            anchor?: {
                batch_id?: string | undefined;
                merkle_root?: string | undefined;
                chain?: string | undefined;
                contract_address?: string | undefined;
                transaction_hash?: string | undefined;
            } | undefined;
        };
        verify_md: string;
        completion?: {
            completion_key: string;
            steps_observed: string[];
            steps_missing: string[];
            complete: boolean;
            policy_id?: string | undefined;
        } | undefined;
    };
    lookup_anchor?: boolean | undefined;
}, {
    pack: {
        manifest: {
            batch_id: string;
            merkle_root: string;
            pack_id: string;
            pack_version: "1.0";
            created_at: string;
            files: {
                path: string;
                sha256: string;
            }[];
            event_count: number;
            ai_act_actions: string[];
            regime?: string | undefined;
            system_id?: string | undefined;
            tenant_id?: string | undefined;
        };
        events: {
            event_hash: string;
            event_id: string;
            payload: {
                event_type: string;
                action: string;
                timestamp: string;
                actor?: {
                    id: string;
                    type: "user" | "system" | "admin" | "service";
                    email?: string | undefined;
                } | undefined;
                resource?: {
                    id: string;
                    type: string;
                } | undefined;
                metadata?: Record<string, unknown> | undefined;
            };
            batch_id?: string | undefined;
            event_signature?: string | undefined;
            event_signature_key_id?: string | undefined;
        }[];
        proofs: {
            event_hash: string;
            event_id: string;
            merkle_root: string;
            proof: {
                position: "left" | "right";
                hash: string;
            }[];
        }[];
        trust: {
            pack_mode: "crypto_log" | "crypto_log_anchored";
            platform_keys?: {
                key_id: string;
                public_key_pem?: string | undefined;
                note?: string | undefined;
            }[] | undefined;
            anchor?: {
                batch_id?: string | undefined;
                merkle_root?: string | undefined;
                chain?: string | undefined;
                contract_address?: string | undefined;
                transaction_hash?: string | undefined;
            } | undefined;
        };
        verify_md: string;
        completion?: {
            completion_key: string;
            steps_observed: string[];
            steps_missing: string[];
            complete: boolean;
            policy_id?: string | undefined;
        } | undefined;
    };
    lookup_anchor?: boolean | undefined;
}>;
export declare const verifyReportSchema: z.ZodObject<{
    ok: z.ZodBoolean;
    pack_id: z.ZodString;
    checks: z.ZodArray<z.ZodObject<{
        id: z.ZodEnum<["manifest_present", "verify_md_present", "file_integrity", "event_hash", "merkle_inclusion", "proofs_present", "trust_present", "completion_consistency", "anchor_fields"]>;
        passed: z.ZodBoolean;
        detail: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }, {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }>, "many">;
    failed: z.ZodArray<z.ZodObject<{
        id: z.ZodEnum<["manifest_present", "verify_md_present", "file_integrity", "event_hash", "merkle_inclusion", "proofs_present", "trust_present", "completion_consistency", "anchor_fields"]>;
        passed: z.ZodBoolean;
        detail: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }, {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    ok: boolean;
    failed: {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }[];
    pack_id: string;
    checks: {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }[];
}, {
    ok: boolean;
    failed: {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }[];
    pack_id: string;
    checks: {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }[];
}>;
export declare const anchorLookupResultSchema: z.ZodObject<{
    attempted: z.ZodBoolean;
    confirmed: z.ZodOptional<z.ZodBoolean>;
    detail: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    attempted: boolean;
    detail?: string | undefined;
    confirmed?: boolean | undefined;
}, {
    attempted: boolean;
    detail?: string | undefined;
    confirmed?: boolean | undefined;
}>;
export declare const verifyEvidencePackResponseSchema: z.ZodObject<{
    ok: z.ZodBoolean;
    pack_id: z.ZodString;
    checks: z.ZodArray<z.ZodObject<{
        id: z.ZodEnum<["manifest_present", "verify_md_present", "file_integrity", "event_hash", "merkle_inclusion", "proofs_present", "trust_present", "completion_consistency", "anchor_fields"]>;
        passed: z.ZodBoolean;
        detail: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }, {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }>, "many">;
    failed: z.ZodArray<z.ZodObject<{
        id: z.ZodEnum<["manifest_present", "verify_md_present", "file_integrity", "event_hash", "merkle_inclusion", "proofs_present", "trust_present", "completion_consistency", "anchor_fields"]>;
        passed: z.ZodBoolean;
        detail: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }, {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }>, "many">;
} & {
    anchor_lookup: z.ZodOptional<z.ZodObject<{
        attempted: z.ZodBoolean;
        confirmed: z.ZodOptional<z.ZodBoolean>;
        detail: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        attempted: boolean;
        detail?: string | undefined;
        confirmed?: boolean | undefined;
    }, {
        attempted: boolean;
        detail?: string | undefined;
        confirmed?: boolean | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    ok: boolean;
    failed: {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }[];
    pack_id: string;
    checks: {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }[];
    anchor_lookup?: {
        attempted: boolean;
        detail?: string | undefined;
        confirmed?: boolean | undefined;
    } | undefined;
}, {
    ok: boolean;
    failed: {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }[];
    pack_id: string;
    checks: {
        id: "manifest_present" | "verify_md_present" | "file_integrity" | "event_hash" | "merkle_inclusion" | "proofs_present" | "trust_present" | "completion_consistency" | "anchor_fields";
        passed: boolean;
        detail: string;
    }[];
    anchor_lookup?: {
        attempted: boolean;
        detail?: string | undefined;
        confirmed?: boolean | undefined;
    } | undefined;
}>;
export type VerifyCheckId = z.infer<typeof verifyCheckIdSchema>;
export type VerifyCheckResult = z.infer<typeof verifyCheckResultSchema>;
export type EvidencePack = z.infer<typeof evidencePackSchema>;
export type VerifyEvidencePackRequest = z.infer<typeof verifyEvidencePackRequestSchema>;
export type VerifyReport = z.infer<typeof verifyReportSchema>;
export type VerifyEvidencePackResponse = z.infer<typeof verifyEvidencePackResponseSchema>;
//# sourceMappingURL=verify.d.ts.map