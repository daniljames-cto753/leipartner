import {
  Amex,
  ApplePay,
  Coop,
  GooglePay,
  LHV,
  Luminor,
  Master,
  Revolut,
  SEB,
  SwedBank,
  Visa,
} from "@/assets/icons/payment-methods";
import { JSX, ReactNode } from "react";

export type PaymentProps = {
  id: number;
  icon: ReactNode;
};
export const BankPayments: PaymentProps[] = [
  {
    id: 1,
    icon: <Luminor />,
  },
  {
    id: 2,
    icon: <LHV />,
  },
  {
    id: 3,
    icon: <SEB />,
  },
  {
    id: 4,
    icon: <SwedBank />,
  },
  {
    id: 5,
    icon: <Revolut />,
  },
  {
    id: 6,
    icon: <Coop />,
  },
];

export const CardPayments: PaymentProps[] = [
  {
    id: 7,
    icon: <Master />,
  },
  {
    id: 8,
    icon: <Visa />,
  },
  {
    id: 9,
    icon: <ApplePay />,
  },
  {
    id: 10,
    icon: <GooglePay />,
  },
  {
    id: 11,
    icon: <Amex />,
  },
];

export default [...BankPayments] as PaymentProps[];
