import React, { FC, useState, useEffect } from "react";
import CEO from "@/assets/images/CEO.webp";
import Image from "next/image";
import Input from "@/components/lei-modal-form/input";
import { usePostContact } from "@/lib/api/mutations";
import Loader from "@/components/ui/loader";
import { useLanguages } from "@/hooks/use-languages";
import { useRouter } from "next/router";
import Head from "next/head";

export interface ContactUsProps {}

const ContactUsPageEt: FC<ContactUsProps> = () => {
  const { selectedLanguage } = useLanguages();
  const { push, locale } = useRouter();
  const { mutateAsync: sendContact } = usePostContact();

  useEffect(() => {
    if (selectedLanguage === "EN") {
      push("/contact", "/contact", { locale: locale });
    }
  }, [selectedLanguage]);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    firstName: "",
    email: "",
    message: "",
  });

  const [shouldSubmit, setShouldSubmit] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const newErrors = {
      firstName: "",
      email: "",
      message: "",
    };
    let isValid = true;

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm() && shouldSubmit) {
      setIsLoading(true);
      try {
        await sendContact(formData);
        setIsSuccess(true);
        setTimeout(() => {
          setIsSuccess(false);
          setFormData({
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
          });
        }, 2000);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      <Head>
        <title>Võta ühendust</title>
        <meta property="og:url" content={`https://leipartner.com/${locale}/kontakt`} />
      </Head>
      <main>
        <div className="box grid grid-cols-1 md:grid-cols-2 gap-[50px] items-center justify-between py-[50px] md:py-[100px] font-['Inter']">
          <div className="max-w-[561px]">
            <div className="flex flex-col gap-5">
              <h1
                className={
                  "mainA:text-[64px] text-[40px] main:text-[48px] uppercase text-primary font-semibold"
                }
              >
                Võta ühendust
              </h1>
              <p className="leading-[19.6px] sm:leading-[22.4px] text-[14px] sm:text-[16px]">
                Vajad abi LEI koodi ostmisel? Võta meiega ühendust! Oleme siin,
                et muuta LEI koodi hankimine või uuendamine lihtsaks ja kiireks.
              </p>
              <Image
                src={CEO}
                alt="CEO"
                className="rounded-[20px] hidden md:block"
                width={465}
                height={500}
              />
            </div>
            <div className="hidden md:block">
              <p className="mt-5 text-[20px] md:text-[24px]">
                Endrik Kõverjalg
              </p>
              <span className="text-[#aaa] text-[14px] md:text-[16px] ">
                CEO
              </span>

              <div className="flex flex-col gap-5 mt-[60px]">
                <h3 className="text-[24px]">Leipartner OÜ</h3>
                <p className="text-[16px]">LEI Kood: 894500SMOMUFH0UZXT46</p>

                <div className="flex flex-col gap-4 [&>div>p]:text-[16px] [&>div>p]:font-extralight">
                  <div className="flex gap-4">
                    <svg
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M4 4.00049H20C21.1046 4.00049 22 4.89592 22 6.00049V18.0005C22 19.1051 21.1046 20.0005 20 20.0005H4C2.89543 20.0005 2 19.1051 2 18.0005V6.00049C2 4.89592 2.89543 4.00049 4 4.00049ZM13.65 15.4505L20 11.0005V8.90049L12.65 14.0505C12.2591 14.3218 11.7409 14.3218 11.35 14.0505L4 8.90049V11.0005L10.35 15.4505C11.341 16.1432 12.659 16.1432 13.65 15.4505Z"
                        fill="black"
                      />
                    </svg>
                    <p>endrik@leipartner.com</p>
                  </div>
                  <div className="flex gap-4">
                    <svg
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M17 21.0003C15.3463 20.9988 13.7183 20.5901 12.26 19.8103L11.81 19.5603C8.70075 17.8886 6.15169 15.3395 4.48 12.2303L4.23 11.7803C3.42982 10.3137 3.00713 8.67097 3 7.00027V6.33027C2.99958 5.79723 3.21196 5.28607 3.59 4.91027L5.28 3.22027C5.44413 3.05487 5.67581 2.97515 5.90696 3.00453C6.13811 3.03391 6.34248 3.16907 6.46 3.37027L8.71 7.23027C8.93753 7.62316 8.87183 8.12003 8.55 8.44027L6.66 10.3303C6.50304 10.4855 6.46647 10.7253 6.57 10.9203L6.92 11.5803C8.17704 13.9087 10.0893 15.8175 12.42 17.0703L13.08 17.4303C13.275 17.5338 13.5148 17.4972 13.67 17.3403L15.56 15.4503C15.8802 15.1285 16.3771 15.0628 16.77 15.2903L20.63 17.5403C20.8312 17.6578 20.9664 17.8622 20.9957 18.0933C21.0251 18.3245 20.9454 18.5562 20.78 18.7203L19.09 20.4103C18.7142 20.7883 18.203 21.0007 17.67 21.0003H17Z"
                        fill="black"
                      />
                    </svg>
                    <p>+372 56257657</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <form className="space-y-[27px] w-full" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input
                  type="text"
                  placeholder="Eesnimi*"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  error={errors.firstName}
                  className="w-full h-[64px]"
                />
                <Input
                  type="text"
                  placeholder="Perekonnanimi"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full h-[64px]"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input
                  type="email"
                  placeholder="E-post*"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  error={errors.email}
                  className="w-full h-[64px]"
                />
                <Input
                  type="text"
                  placeholder="Telefon"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full h-[64px]"
                />
              </div>
              <Input
                type="text"
                placeholder="Teema"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                className="w-full h-[64px]"
              />
              <textarea
                placeholder="Sõnum*"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                className="border border-[#D7D7D7] h-[276px] md:h-[340px] resize-none max-sm:text-[14px] max-sm:placeholder:text-[14px] sm:h-[64px] px-6 py-6 text-16 font-medium rounded-[12px] w-full placeholder:text-[16px] placeholder:font-medium outline-none trans focus:ring-4 focus:ring-opacity-20 focus:ring-primary focus:border-primary text-dark placeholder:text-dark hover:border-primary"
              />
              {errors.message && (
                <p className="text-red-600 text-sm">{errors.message}</p>
              )}
              <div className="flex items-start space-x-2">
                <input
                  checked={shouldSubmit}
                  onChange={(e) => {
                    setShouldSubmit(e.target.checked);
                  }}
                  name={"agree"}
                  id={"agree"}
                  type={"checkbox"}
                  className={"w-5 h-5 accent-primary rounded-[6px]"}
                />{" "}
                <p className="text-sm md:text-base">
                  Olen lugenud ja nõustun{" "}
                  <a
                    href={`${locale}/privaatsuspoliitika`}
                    className="text-green-600 underline"
                  >
                    privaatsuspoliitikaga
                  </a>
                </p>
              </div>
              <button
                type="submit"
                disabled={isLoading || !shouldSubmit}
                className={`w-full h-[64px] rounded-md transition duration-300 hover:bg-gray-700 text-white disabled:bg-opacity-50 flex items-center justify-center ${
                  isSuccess ? "bg-primary" : "bg-dark"
                }`}
              >
                {isLoading ? (
                  <Loader loading={true} size={26} />
                ) : isSuccess ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={26}
                    height={26}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-circle-check-big"
                  >
                    <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                    <path d="m9 11 3 3L22 4" />
                  </svg>
                ) : (
                  "Saada"
                )}
              </button>
            </form>
            <img
              src={CEO.src}
              alt="CEO"
              className="w-full h-auto mt-5 rounded-[20px] md:hidden"
            />
            <div className="md:hidden">
              <p className="mt-5 text-[20px] md:text-[24px]">
                Endrik Kõverjalg
              </p>
              <span className="text-[#aaa] text-[14px] md:text-[16px] ">
                CEO
              </span>

              <div className="flex flex-col gap-5 mt-[60px]">
                <h3 className="text-[24px] font-semibold">Leipartner OÜ</h3>
                <p className="text-[16px]">LEI Kood: 894500SMOMUFH0UZXT46</p>

                <div className="flex flex-col gap-4 [&>div>p]:text-[16px] [&>div>p]:font-extralight">
                  <div className="flex gap-4">
                    <svg
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M4 4.00049H20C21.1046 4.00049 22 4.89592 22 6.00049V18.0005C22 19.1051 21.1046 20.0005 20 20.0005H4C2.89543 20.0005 2 19.1051 2 18.0005V6.00049C2 4.89592 2.89543 4.00049 4 4.00049ZM13.65 15.4505L20 11.0005V8.90049L12.65 14.0505C12.2591 14.3218 11.7409 14.3218 11.35 14.0505L4 8.90049V11.0005L10.35 15.4505C11.341 16.1432 12.659 16.1432 13.65 15.4505Z"
                        fill="black"
                      />
                    </svg>
                    <p>endrik@leipartner.com</p>
                  </div>
                  <div className="flex gap-4">
                    <svg
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M17 21.0003C15.3463 20.9988 13.7183 20.5901 12.26 19.8103L11.81 19.5603C8.70075 17.8886 6.15169 15.3395 4.48 12.2303L4.23 11.7803C3.42982 10.3137 3.00713 8.67097 3 7.00027V6.33027C2.99958 5.79723 3.21196 5.28607 3.59 4.91027L5.28 3.22027C5.44413 3.05487 5.67581 2.97515 5.90696 3.00453C6.13811 3.03391 6.34248 3.16907 6.46 3.37027L8.71 7.23027C8.93753 7.62316 8.87183 8.12003 8.55 8.44027L6.66 10.3303C6.50304 10.4855 6.46647 10.7253 6.57 10.9203L6.92 11.5803C8.17704 13.9087 10.0893 15.8175 12.42 17.0703L13.08 17.4303C13.275 17.5338 13.5148 17.4972 13.67 17.3403L15.56 15.4503C15.8802 15.1285 16.3771 15.0628 16.77 15.2903L20.63 17.5403C20.8312 17.6578 20.9664 17.8622 20.9957 18.0933C21.0251 18.3245 20.9454 18.5562 20.78 18.7203L19.09 20.4103C18.7142 20.7883 18.203 21.0007 17.67 21.0003H17Z"
                        fill="black"
                      />
                    </svg>
                    <p>+372 56257657</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ContactUsPageEt;
