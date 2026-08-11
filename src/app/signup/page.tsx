"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, ArrowRight, ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/lib/app-store";
import { sleep } from "@/lib/utils";

const verifySteps = [
  "Submitting request",
  "Confirming organisation",
  "Applying role permissions",
  "Account verified",
];

export default function SignupPage() {
  const router = useRouter();
  const login = useAppStore((s) => s.login);
  const setOnboarding = useAppStore((s) => s.setOnboarding);
  const [step, setStep] = useState(0);
  const [verifying, setVerifying] = useState(false);
  const [verifyIdx, setVerifyIdx] = useState(0);
  const [form, setForm] = useState({
    fullName: "Md. Arif Rahman",
    email: "arif.rahman@mohpw.gov.bd",
    mobile: "+880 1711-482019",
    employeeId: "MHPW-SCO-2019-084",
    organisation: "Ministry of Housing and Public Works",
    department: "Land / Abandoned Property",
    designation: "Senior Case Officer",
    office: "Dhaka Secretariat",
    role: "Senior Case Officer",
    scope: "My cases / My team",
  });

  const update = (key: string, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = async () => {
    setVerifying(true);
    for (let i = 0; i < verifySteps.length; i++) {
      setVerifyIdx(i);
      await sleep(700);
    }
    login(form.email);
    setOnboarding({
      role: "senior_case_officer",
      organisationId: "org-mohpw",
      department: form.department,
    });
    router.push("/onboarding");
  };

  return (
    <div className="min-h-screen bg-background px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="mb-8 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
            <Building2 className="h-4 w-4" />
          </div>
          <span className="font-bold">CaseOS</span>
        </Link>

        <h1 className="text-3xl font-bold tracking-tight">
          Create Government Account
        </h1>
        <p className="mt-2 text-muted">
          Access is subject to verification by your organisation administrator.
        </p>

        <div className="mt-6 flex gap-2">
          {["Personal", "Employment", "Access"].map((label, i) => (
            <div
              key={label}
              className={`flex-1 rounded-full px-3 py-2 text-center text-xs font-semibold ${
                i <= step ? "bg-primary text-white" : "bg-white text-muted border border-border"
              }`}
            >
              {label}
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-[24px] border border-border bg-white p-6 shadow-[var(--shadow-soft)]">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="p" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                {[
                  ["fullName", "Full name"],
                  ["email", "Official email"],
                  ["mobile", "Mobile number"],
                ].map(([key, label]) => (
                  <label key={key} className="block">
                    <span className="mb-1.5 block text-sm font-medium">{label}</span>
                    <input
                      value={form[key as keyof typeof form]}
                      onChange={(e) => update(key, e.target.value)}
                      className="h-11 w-full rounded-xl border border-border px-3 text-sm outline-none focus:border-accent"
                    />
                  </label>
                ))}
              </motion.div>
            )}
            {step === 1 && (
              <motion.div key="e" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                {[
                  ["employeeId", "Employee / officer ID"],
                  ["organisation", "Organisation"],
                  ["department", "Department / unit"],
                  ["designation", "Designation"],
                  ["office", "Office location"],
                ].map(([key, label]) => (
                  <label key={key} className="block">
                    <span className="mb-1.5 block text-sm font-medium">{label}</span>
                    <input
                      value={form[key as keyof typeof form]}
                      onChange={(e) => update(key, e.target.value)}
                      className="h-11 w-full rounded-xl border border-border px-3 text-sm outline-none focus:border-accent"
                    />
                  </label>
                ))}
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="a" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                {[
                  ["role", "Requested role"],
                  ["scope", "Requested visibility scope"],
                ].map(([key, label]) => (
                  <label key={key} className="block">
                    <span className="mb-1.5 block text-sm font-medium">{label}</span>
                    <input
                      value={form[key as keyof typeof form]}
                      onChange={(e) => update(key, e.target.value)}
                      className="h-11 w-full rounded-xl border border-border px-3 text-sm outline-none focus:border-accent"
                    />
                  </label>
                ))}
                <p className="rounded-2xl bg-accent-soft/50 px-4 py-3 text-sm text-muted">
                  Access is subject to verification by your organisation administrator.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 flex gap-2">
            {step > 0 && (
              <Button variant="secondary" onClick={() => setStep((s) => s - 1)}>
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
            )}
            {step < 2 ? (
              <Button className="ml-auto" onClick={() => setStep((s) => s + 1)}>
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button className="ml-auto" onClick={submit} disabled={verifying}>
                Submit for verification
              </Button>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {verifying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
          >
            <div className="w-[min(400px,calc(100%-2rem))] rounded-[24px] bg-white p-6 shadow-[var(--shadow-lift)]">
              <p className="text-lg font-bold">Verifying account</p>
              <div className="mt-4 space-y-2">
                {verifySteps.map((label, i) => (
                  <div
                    key={label}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium ${
                      i <= verifyIdx ? "bg-success-soft text-success" : "bg-[#f3f4f6] text-muted"
                    }`}
                  >
                    {i <= verifyIdx && <Check className="h-4 w-4" />}
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
