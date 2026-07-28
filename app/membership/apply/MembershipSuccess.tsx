"use client";

import {
  FormSuccess,
} from "@/components/forms";

type Props = {
  reference: string;
};

export default function MembershipSuccess({
  reference,
}: Props) {

  return (
    <FormSuccess
      reference={reference}
    />
  );

}