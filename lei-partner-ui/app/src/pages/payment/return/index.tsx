import { GetServerSideProps, NextPage } from "next";
import { useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { useTranslation } from "@/hooks/use-translation";
import { hashEmailSHA256 } from "@/lib/utils";

interface PaymentPageProps {
  data: any;
  success: string;
}

const PaymentPage: NextPage<PaymentPageProps> = ({ data, success }) => {
  const { t } = useTranslation();
  const router = useRouter();

  const postDataLayer = async (data: any, type: string) => {
    if (
      typeof window !== "undefined" &&
      (window as any).dataLayer &&
      data?.status === 200
    ) {
      const dataLayer = (window as any).dataLayer;

      const hash_email = await hashEmailSHA256(data.email);

      dataLayer.push({ ecommerce: null });

      dataLayer.push({
        event: type?.toLowerCase(),
        ecommerce: { ...data, hash_email },
      });
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined" && data) {
      postDataLayer(data, data.type);
    }

    const { temp, ...restQuery } = router.query;
    if (temp) {
      router.replace(
        { pathname: router.pathname, query: restQuery },
        undefined,
        { shallow: true }
      );
    }
  }, [data, router]);

  return success === "true" ? (
    <div className="inset-0 flex items-center justify-center z-50">
      <div className="relative bg-white p-12 rounded-3xl w-full h-[55rem] flex flex-col mb-20 justify-center items-center gap-10">
        <div className="flex justify-center h-[50px] w-full">
          <h2 className="text-6xl text-primary font-semibold mb-4 uppercase">
            {t("thankYou")}!
          </h2>
        </div>
        <div>
          <Link href="/">
            <p>
              {t("backTo")}{" "}
              <span className="text-primary border-b-2">{t("homePage")}</span>
            </p>
          </Link>
        </div>
      </div>
    </div>
  ) : (
    <div className="inset-0 flex items-center justify-center z-50">
      <div className="relative bg-white p-12 rounded-3xl w-full h-[55rem] flex flex-col mb-20 justify-center items-center gap-10">
        <div className="flex justify-center h-[50px] w-full">
          <h2 className="text-6xl text-red-600 font-semibold mb-4">
            {t("paymentFailed").toUpperCase()}!
          </h2>
        </div>
        <div>
          <Link href="/">
            <p>
              {t("backTo")}{" "}
              <span className="text-primary border-b-2">{t("homePage")}</span>
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { query } = context;
  const { temp, success } = query;
  let data = null;

  if (temp) {
    try {
      const BACK_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
      const res = await fetch(`${BACK_URL}/orders/${temp}`);
      if (res.ok) {
        data = await res.json();
      }
    } catch (err: any) {}
  }

  return {
    props: {
      data,
      success: success || "false",
    },
  };
};
