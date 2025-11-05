"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useConfirmLei } from "@/lib/api/mutations";
import { useTranslation } from "@/hooks/use-translation";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Spinner from "@/components/spinner";

const ConfirmPage = () => {
  const trackingId = useSearchParams().get("trackingId");
  const type = useSearchParams().get("type");
  const { t } = useTranslation();
  const [status, setStatus] = useState<string>("");
  const { mutateAsync: confirm, data, isPending } = useConfirmLei();

  useEffect(() => {
    if (!trackingId || !type) return;

    const sendConfirmation = async () => {
      confirm({
        trackingId: trackingId as string,
        type: type as "true" | "false",
      });
      // router.replace(pathname);
    };

    sendConfirmation();
  }, [trackingId, type]);

  useEffect(() => {
    if (!!data?.data) {
      const res = data.data;

      if (res.orderStatus === "failure") {
        setStatus("failure");
      } else if (res.orderStatus === "in_progress") {
        if (res.message.includes("already")) {
          setStatus("already");
        } else {
          setStatus("success");
        }
      } else if (res.orderStatus === "invalid_request") {
        setStatus("invalid");
      } else if (res.orderStatus === "authorization_error") {
        setStatus("auth_error");
      } else if (res.orderStatus === "pending_gui") {
        setStatus("pending_gui");
      }
    }
  }, [data]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {isPending ? (
        <div className="h-[calc(100vh-120px)] relative mt-[-50px]">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Spinner size={80} color="text-primary" />
          </div>
        </div>
      ) : (
        <div className=" inset-0 flex items-center justify-center z-50 mt-[-50px]">
          <div className="relative  bg-white p-12 rounded-3xl  w-full h-[55rem] flex flex-col mb-20 justify-center items-center gap-10">
            <div className="flex justify-center h-[50px] w-full ">
              <h2
                className={`text-6xl font-semibold mb-4 uppercase ${
                  status === "success" ||
                  status === "already" ||
                  status === "pending_gui"
                    ? "text-primary"
                    : "text-red-600"
                }`}
              >
                {status === "success" ||
                status === "already" ||
                status === "pending_gui"
                  ? "Thank you!"
                  : status === "failure"
                    ? "Failure!"
                    : status === "invalid"
                      ? "Invalid data!"
                      : ""}
              </h2>
            </div>
            <p>
              {status === "success"
                ? type === "true"
                  ? "You have successfully submited your data. Your request is in progress!"
                  : "You have declined the given data. For additional information please contact with info@leipartner.com"
                : status === "failure"
                  ? `You have already submitted that you are ${
                      type === "false" ? "not " : ""
                    }agree with given data. For more information please contact info@leipartner.com`
                  : status === "already"
                    ? `You have already submitted. Please be patient and for more information you can contact with info@leipartner.com`
                    : status === "invalid"
                      ? "The provided trackingId is invalid. Please contact info@leipartner.com"
                      : status === "auth_error"
                        ? "There is authorization error. Please contact info@leipartner.com"
                        : status === "pending_gui"
                          ? "Because the Parent Company details have been uploaded, we need some time to check them. If you have any concerns, please contact info@leipartner.com"
                          : data?.data?.message}
            </p>
            <div>
              <Link href="/">
                <p>
                  {t("backTo")}{" "}
                  <span className="text-primary border-b-2">
                    {t("homePage")}
                  </span>
                </p>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConfirmPage;
