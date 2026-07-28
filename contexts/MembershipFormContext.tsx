"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import {
  emptyMembershipApplication,
} from "@/app/membership/apply/membership.types";

import type {
  MembershipApplication,
} from "@/app/membership/apply/membership.types";

type MembershipContextType = {
  data: MembershipApplication;

  updateData: (
    values: Partial<MembershipApplication>
  ) => void;

  currentStep: number;

  nextStep: () => void;

  previousStep: () => void;

  goToStep: (step: number) => void;

  resetForm: () => void;
};

const MembershipContext =
  createContext<MembershipContextType | null>(
    null
  );

export function MembershipProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [currentStep, setCurrentStep] =
    useState(1);

  const [data, setData] =
    useState<MembershipApplication>(
      emptyMembershipApplication
    );

  function updateData(
    values: Partial<MembershipApplication>
  ) {
    setData((previous) => ({
      ...previous,
      ...values,
    }));
  }

  function resetForm() {
    setData(emptyMembershipApplication);
    setCurrentStep(1);
  }

  function scrollTop() {
    if (typeof window !== "undefined") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }

  function nextStep() {
    setCurrentStep((step) => {
      const next = Math.min(step + 1, 8);

      scrollTop();

      return next;
    });
  }

  function previousStep() {
    setCurrentStep((step) => {
      const previous = Math.max(step - 1, 1);

      scrollTop();

      return previous;
    });
  }

  function goToStep(step: number) {
    const target = Math.min(
      Math.max(step, 1),
      8
    );

    setCurrentStep(target);

    scrollTop();
  }

  return (
    <MembershipContext.Provider
      value={{
        data,
        updateData,
        currentStep,
        nextStep,
        previousStep,
        goToStep,
        resetForm,
      }}
    >
      {children}
    </MembershipContext.Provider>
  );
}

export function useMembershipForm() {
  const context =
    useContext(MembershipContext);

  if (!context) {
    throw new Error(
      "useMembershipForm must be used inside MembershipProvider."
    );
  }

  return context;
  
}