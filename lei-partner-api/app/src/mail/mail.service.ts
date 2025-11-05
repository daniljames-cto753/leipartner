import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';
import { config } from 'dotenv';
import { LanguageEnum } from 'src/commons/enums/language.enum';
import { Order } from 'src/order/entity/order.entity';
import * as fs from 'fs';
import * as path from 'path';
import * as handlebars from 'handlebars';
import { OrderTypeEnum } from 'src/commons/enums/order-type.enum';
const pdf = require('html-pdf');
config();

@Injectable()
export class MailService {
  constructor(private readonly mailService: MailerService) {}

  async contactUsMail(body: string, subject?: string) {
    return await this.mailService.sendMail({
      to: 'endrik@leipartner.com',
      from: process.env.MAIL_FROM,
      subject: subject,
      text: body,
    });
  }

  categorizeResponse(response: any, locale: string) {
    const frontUrl = process.env.FRONT_URL;
    const referenceData = response?.referenceData;
    if (
      response.orderStatus === 'server_error' ||
      response.orderStatus === 'authorization_error'
    ) {
      // Responses with message: 9, 16, 17
      return 'An error was occured about your request. Please contact us info@leipartner.com';
    } else if (response.orderStatus === 'pending_gui') {
      // Responses with message: 10, 18, 19
      if (response.type === 'CREATE') {
        return locale === 'en'
          ? `<p>Dear ${response.name},</p>
    
        <p>We have received the new LEI request from ${response.companyName}. Upon receiving the payment, we will proceed with processing your LEI code request.</p>
        
        <p>Thank you if you have already made the payment.</p>
        
        <p>We will send you an invoice once the LEI code is issued.</p>
        
        <p>If you have any questions, please feel free to contact us.</p>`
          : ` <p>Lugupeetud ${response.name},</p>
    
          <p>Oleme ${response.companyName} LEI taotluse kätte saanud. Koheselt peale makse laekumist võtame Teie LEI koodi taotluse töösse.</p>
          
          <p>Täname, kui olete juba taotluse eest maksnud.</p>
          
          <p>Saadame Teile arve, kui LEI kood on väljastatud.</p>
          
          <p>Küsimuste korral võtke meiega julgelt ühendust.</p>`;
      } else if (response.type === 'RENEW') {
        return locale === 'en'
          ? `<p>Dear ${response.name},</p>
    
        <p>We have received the LEI renewal request from ${response.companyName}. Upon receiving the payment, we will proceed with processing your LEI code renewal request.</p>
        
        <p>Thank you if you have already made the payment.</p>
        
        <p>We will send you an invoice once the LEI code is renewed. Please note: LEI renewal, along with the transfer process, may take up to 7 days.</p>
        
        <p>If you have any questions, please feel free to contact us.</p>`
          : `<p>Lugupeetud ${response.name},</p>
    
          <p>Oleme ${response.companyName} LEI uuendamise taotluse kätte saanud. Koheselt peale makse laekumist võtame Teie LEI koodi uuendamise taotluse töösse.</p>
          
          <p>Täname, kui olete juba taotluse eest maksnud.</p>
          
          <p>Saadame Teile arve, kui LEI kood on uuendatud. NB! LEI uuendamine koos ületoomisega võib võtta kuni 7 päeva.</p>
          
          <p>Küsimuste korral võtke meiega julgelt ühendust.</p>`;
      }
    } else if (
      response.orderStatus === 'complete' &&
      response?.publicationStatus === 'published'
    ) {
      if (response.leiNumber || response.leiCode) {
        // Responses with message: 5, 11, 12
        if (response.message) {
          return locale === 'en'
            ? `<p>Hello,</p>
    
            <p>Your LEI code application has been reviewed and your company has been issued an LEI code.</p>
            
            <p>Company name: ${response.companyName}<br>
            LEI: ${response.leiNumber || response.leiCode} <br>
            Valid until: ${new Date(
              response.nextRenewalDate,
            ).toDateString()}</p>
            
            <p>We will notify you at least 60 days in advance of the expiration of the LEI.</p>
            
            <p>The LEI code appears in the global legal entity database within approximately 24 hours (next business day at 2:00 p.m.). After the LEI is published in the GLEIF database, you can check your LEI data <a href="https://www.leipartner.com/${locale}-${response.legalJurisdiction.toLowerCase()}/company/${
                response.leiNumber || response.leiCode
              }">https://www.leipartner.com/${locale}-${response.legalJurisdiction.toLowerCase()}/company/${
                response.leiNumber || response.leiCode
              }</a></p>
            
            <p>NB! The issued LEI code is valid from the moment of issue, but is reflected in the GLEIF database on the next business day. The delays are due to the fact that GLEIF does not update its databases on an ongoing basis, but does so once a day.</p>
            
            <p>You can find the invoice for accounting in the attachment.</p>`
            : `<p>Tere,</p>
    
            <p>Sinu LEI koodi taotlus on läbi vaadatud ja su ettevõttele on väljastatud LEI kood.</p>
            
            <p>Ettevõte: ${response.companyName}<br>
            LEI: ${response.leiNumber || response.leiCode}<br>
            Kehtib kuni: ${new Date(
              response.nextRenewalDate,
            ).toDateString()}</p>
            
            <p>Teavitame sind LEI aegumisest vähemalt 60 päeva ette.</p>
            
            <p>LEI kood ilmub ülemaailmsesse juriidiliste isikute andmebaasi umbes 24 tunni jooksul (järgmisel tööpäeval kell 14.00). Pärast LEI avaldamist GLEIF-i andmebaasis saad oma LEI andmeid kontrollida <a href="https://www.leipartner.com/${locale}-${response.legalJurisdiction.toLowerCase()}/company/${
                response.leiNumber || response.leiCode
              }">https://www.leipartner.com/${locale}-${response.legalJurisdiction.toLowerCase()}/company/${
                response.leiNumber || response.leiCode
              }</a></p>
            
            <p>NB! Väljastatud LEI kood on kehtiv väljastamise hetkest, kuid kajastub GLEIF-i andmebaasis järgmisel tööpäeval. Viive on tingitud sellest, et GLEIF ei uuenda oma andmebaase jooksvalt, vaid teeb seda korra päevas.</p>
            
            <p>Arve raamatupidamise jaoks leiad manusest.</p>`;
        }
      }
    } else if (response.orderStatus === 'in_progress') {
      // Responses: 3, 8, 14, 6, 15, 7
      return locale === 'en'
        ? ` <p>Dear ${response.name},</p>
    
          <p>${response.companyName} LEI request is in progress.</p>
          
          <p>We will send you an invoice once the LEI code is issued.</p>
          
          <p>If you have any questions, please feel free to contact us.</p>`
        : `<p>Lugupeetud ${response.name},</p>
    
            <p>${response.companyName} LEI taotlus on töös.</p>
            
            <p>Saadame Teile arve, kui LEI kood on väljastatud.</p>
            
            <p>Küsimuste korral võtke meiega julgelt ühendust.</p>`;
    } else if (response.orderStatus === 'stopped') {
      // Condition for stopped order status
      // Responses with message: 4
      return locale === 'en'
        ? '<p>Your application has been stopped. Our vetting team will provide details via email.</p><p>If you have any further questions please contact us info@leipartner.com</p>'
        : '<p>Teie taotlus on peatatud. Meie kontrollimeeskond edastab täpsemad andmed e-posti teel.</p><p>Kui teil on lisaküsimusi, võtke meiega ühendust aadressil info@leipartner.com</p>';
    } else if (response.orderStatus === 'pending') {
      // Condition for pending status with a message
      // Responses: 2, 13, 1
      if (response.type === 'CREATE' || response.type === 'TRANSFER') {
        const {
          legalName,
          registrationAuthorityEntityId,
          entityLegalForm,
          entityStatus,
          registrationAuthority,
          legalJurisdiction,
          entityCreationDate,
          legalAddress,
          headquartersAddress,
          otherEntityNames,
        } = referenceData;

        return locale === 'en'
          ? `<p>Dear ${response.name},</p>
      
          <p>We have received the ${
            response.type === 'CREATE' ? 'new' : 'transfer'
          } LEI request from <strong>${legalName}</strong>.</p>
    
          <p>Below is the data we have received:</p>
          
          <p><strong>Legal Name:</strong> ${legalName}</p>
          <p><strong>Registration Authority Entity ID:</strong> ${registrationAuthorityEntityId}</p>
          <p><strong>Entity Legal Form:</strong> ${entityLegalForm}</p>
          <p><strong>Entity Status:</strong> ${entityStatus}</p>
          <p><strong>Registration Authority:</strong> ${registrationAuthority}</p>
          <p><strong>Jurisdiction:</strong> ${legalJurisdiction}</p>
          <p><strong>Entity Creation Date:</strong> ${new Date(
            entityCreationDate,
          ).toLocaleDateString()}</p>
          <p><strong>Legal Address:</strong> ${
            legalAddress.firstAddressLine
          }, ${legalAddress.addressLine1}, ${legalAddress.city}, ${
              legalAddress.postalCode
            }, ${legalAddress.country}</p>
          <p><strong>Headquarters Address:</strong> ${
            headquartersAddress.firstAddressLine
          }, ${headquartersAddress.addressLine1}, ${
              headquartersAddress.city
            }, ${headquartersAddress.postalCode}, ${
              headquartersAddress.country
            }</p>
          ${
            otherEntityNames.length > 0
              ? `<p><strong>Other Entity Names:</strong> ${otherEntityNames
                  .map((name) => `${name.type}: ${name.value}`)
                  .join(', ')}</p>`
              : ''
          }
          
          <p>Please review the above information carefully. If everything is correct, click the "Yes" button below. If there are errors, click "No" to update the data.</p>
    
          <p>Please select an action:</p>
                 <p>
                   <a href="${frontUrl}/${locale}-${
              response.legalJurisdiction
            }/confirm?trackingId=${
              response.trackingId
            }&type=true" style="background-color: #01AC6A; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer;" >
                     Yes
                   </a>
                   <a href="${frontUrl}/${locale}-${
              response.legalJurisdiction
            }/confirm?trackingId=${
              response.trackingId
            }&type=false" style="background-color: #dc2626; color: white; padding: 10px 20px; border: none; border-radius: 5px; margin-left: 10px; cursor: pointer;">
                     No
                   </a>
          </p>
          
          ${
            response.type === 'CREATE'
              ? `<p>Upon receiving the payment, we will proceed with processing your LEI code request.</p>
          
          <p>Thank you if you have already made the payment.</p>
          
          <p>We will send you an invoice once the LEI code is issued.</p>`
              : ''
          }
          
          <p>If you have any questions, please feel free to contact us.</p>`
          : ` <p>Lugupeetud ${response.name},</p>
      
          <p>Oleme <strong>${legalName}</strong> LEI taotluse kätte saanud.</p>
    
              <p>Allpool on andmed, mille oleme Teie taotlusega seoses saanud:</p>
    
              <p><strong>Juriidiline nimi:</strong> ${legalName}</p>
              <p><strong>Registreerimisasutuse ettevõtte ID:</strong> ${registrationAuthorityEntityId}</p>
              <p><strong>Juriidiline vorm:</strong> ${entityLegalForm}</p>
              <p><strong>Juriidiline staatus:</strong> ${entityStatus}</p>
              <p><strong>Registreerimisasutus:</strong> ${registrationAuthority}</p>
              <p><strong>Jurisdiktsioon:</strong> ${legalJurisdiction}</p>
              <p><strong>Ettevõtte loomise kuupäev:</strong> ${new Date(
                entityCreationDate,
              ).toLocaleDateString()}</p>
              <p><strong>Juriidiline aadress:</strong> ${
                legalAddress.firstAddressLine
              }, ${legalAddress.addressLine1}, ${legalAddress.city}, ${
              legalAddress.postalCode
            }, ${legalAddress.country}</p>
              <p><strong>Peakontori aadress:</strong> ${
                headquartersAddress.firstAddressLine
              }, ${headquartersAddress.addressLine1}, ${
              headquartersAddress.city
            }, ${headquartersAddress.postalCode}, ${
              headquartersAddress.country
            }</p>
              ${
                otherEntityNames.length > 0
                  ? `<p><strong>Muud juriidilised nimed:</strong> ${otherEntityNames
                      .map((name) => `${name.type}: ${name.value}`)
                      .join(', ')}</p>`
                  : ''
              }
              
              <p>Palun vaadake ülaltoodud andmed hoolikalt üle. Kui kõik on korrektne, vajutage allolevale nupule "Jah". Kui andmetes esineb vigu, vajutage "Ei" ja parandage andmeid.</p>

              <p>Valige toiming:</p>
                 <p>
                   <a href="${frontUrl}/${locale}-${
              response.legalJurisdiction
            }/confirm?trackingId=${
              response.trackingId
            }&type=true" style="background-color: #01AC6A; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer;" >
                      Jah
                   </a>
                   <a href="${frontUrl}/${locale}-${
              response.legalJurisdiction
            }/confirm?trackingId=${
              response.trackingId
            }&type=false" style="background-color: #dc2626; color: white; padding: 10px 20px; border: none; border-radius: 5px; margin-left: 10px; cursor: pointer;">
                      Ei
                   </a>
          </p>
    
              ${
                response.type === 'CREATE'
                  ? `<p>Koheselt peale makse laekumist võtame Teie LEI koodi taotluse töösse.</p>
    
              <p>Täname, kui olete juba taotluse eest maksnud.</p>
    
              <p>Saadame Teile arve, kui LEI kood on väljastatud.</p>`
                  : ''
              }
    
              <p>Küsimuste korral võtke meiega julgelt ühendust.</p>`;
      } else if (response.type === 'RENEW') {
        return locale === 'en'
          ? `<p>Dear ${response.name},</p>
    
        <p>We have received the LEI renewal request from ${response.companyName}. Upon receiving the payment, we will proceed with processing your LEI code renewal request.</p>
        
        <p>Thank you if you have already made the payment.</p>
        
        <p>We will send you an invoice once the LEI code is renewed. Please note: LEI renewal, along with the transfer process, may take up to 7 days.</p>
        
        <p>If you have any questions, please feel free to contact us.</p>`
          : `<p>Lugupeetud ${response.name},</p>
    
          <p>Oleme ${response.companyName} LEI uuendamise taotluse kätte saanud. Koheselt peale makse laekumist võtame Teie LEI koodi uuendamise taotluse töösse.</p>
          
          <p>Täname, kui olete juba taotluse eest maksnud.</p>
          
          <p>Saadame Teile arve, kui LEI kood on uuendatud. NB! LEI uuendamine koos ületoomisega võib võtta kuni 7 päeva.</p>
          
          <p>Küsimuste korral võtke meiega julgelt ühendust.</p>`;
      }
    } else {
      // Default condition for unknown or unexpected responses
      if (response.message) {
        return response.message;
      } else {
        return response.orderStatus;
      }
    }
  }

  async sendNoitification(to: string, res: any, locale: string) {
    const htmlTemplate = `<!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Email Template</title>
        <style>
          @import url("https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap");
    
          body {
            margin: 0;
            padding: 0;
          }
    
          .logo {
            text-align: center;
          }
    
          .logo img {
            margin-bottom: 28.5px;
            max-width: 172px;
            height: auto;
            margin-left: auto;
            margin-right: auto;
          }
    
          h1 {
            color: #01ac6a;
            font-size: 1.8rem;
            margin-bottom: 60px;
            font-family: "Plus Jakarta Sans", sans-serif;
            text-align: center;
          }
    
          .article {
            font-size: 1.2rem;
            line-height: 1.6rem;
            font-family: "Inter", sans-serif !important;
            width: 100%;
          }
    
          a {
            color: #01ac6a;
            text-decoration: none;
            border-bottom: 1px solid #01ac6a;
            width: fit-content;
            font-size: 1.2rem;
          }
          
          .wrapper {
            width: 100%;
            margin-left: auto;
            margin-right: auto;
            padding: 50px;
            background-color: #f4f4f4;
          }

          .container {
            max-width: 560px;
            padding: 40px;
            border: 1px solid #01AC6A;
            background-color: #ffffff;
            border-radius: 10px;
            box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.1);
          }

        </style>
      </head>
      <body>
        <table width="100%" height="100vh" cellpadding="0" cellspacing="0" class="wrapper">
          <tr>
            <td align="center">
              <table width="600" cellpadding="0" cellspacing="0" border="0" class="container">
                <tr>
                  <td class="logo">
                    <img src="https://leipartner.com/images/logo.png" alt="LEI Partner Logo" width="172" height="29" style="display:block; border:0;" />
                  </td>
                </tr>
                <tr>
                  <td class="article">
                    ${this.categorizeResponse(res, locale)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
    `;

    let subject = res.companyName ?? '';

    const inProgressStates = ['in_progress', 'pending', 'pending_gui'];

    if (res.orderStatus === 'complete') {
      subject +=
        locale === 'en' ? ' LEI code is issued' : ' LEI kood on väljastatud';
    } else if (inProgressStates.includes(res.orderStatus)) {
      if (res.orderStatus === 'pending' && !!res?.referenceData) {
        subject +=
          res.type === 'CREATE'
            ? locale === 'en'
              ? ' LEI code request is in progress'
              : ' LEI koodi taotlus on töös'
            : locale === 'en'
            ? ' LEI code renewal request is in progress'
            : ' LEI koodi uuendamise taotlus on pooleli';
      } else {
        subject +=
          res.type === 'CREATE'
            ? locale === 'en'
              ? ' LEI code request is in progress'
              : ' LEI koodi taotlus on töös'
            : locale === 'en'
            ? ' LEI code renewal request is in progress'
            : ' LEI koodi uuendamise taotlus on pooleli';
      }
    } else {
      subject += locale === 'en' ? ' LEI code issue' : 'LEI koodi probleem';
    }

    return await this.mailService.sendMail({
      to,
      subject: subject,
      from: process.env.MAIL_FROM,
      html: htmlTemplate,
    });
  }

  async sendRenewalReminder(
    to: string,
    companyName: string,
    fullName: string,
    leiNumber: string,
    expireDuration: number,
    locale: 'en' | 'et',
  ) {
    const subject =
      locale === LanguageEnum.EE
        ? `Your Legal Entity Identifier (LEI) - (${leiNumber}) for: ${companyName} - Is due to expire in ${expireDuration} days time.`
        : `Teie juriidilise isiku identifikaator (LEI) - (${leiNumber}): ${companyName} - aegub ${expireDuration} päeva pärast.`;

    const text = `<!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Email Template</title>
        <style>
          @import url("https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap");
    
          body {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
    
          .logo {
            margin-bottom: 78.5px;
            margin-top: 72px;
          }
    
          h1 {
            color: #01ac6a;
            font-size: 25px;
            margin-bottom: 60px;
            font-family: "Plus Jakarta Sans", sans-serif;
          }
    
          article {
            display: flex;
            flex-direction: column;
            max-width: 560px;
            font-size: 16px;
            line-height: 22.5px;
            font-family: "Inter", sans-serif !important;
          }
    
          a {
            color: #01ac6a;
            text-decoration: none;
            border-bottom: 1px solid #01ac6a;
          }
        </style>
      </head>
      <body>
        <div class="logo">
          <img src="https://leipartner.com/images/logo.png" alt="LEI Partner Logo" width="172" height="29" style="display:block; border:0;" />
        </div>
        ${
          locale === LanguageEnum.EE
            ? `<article>
        <p>Dear ${fullName},</p>
        </br>
        <p>
          Your LEI (${leiNumber}) is expiring in ${expireDuration} days. Please visit our site to start the renewal process or just <a href="https://stage.leipartner.com/>click here</a>. If you have bought an automatic renewal, we will send you the invoice and renew it automatically.
        </p>
        </br>
        <p>
        It's important to keep everything up to date and accurate. You'll have a chance to ensure you update the record and take care of any recent changes in the data of the record.  It's in all our interests to ensure that data remains accurate at all times.
        </p>
        </br>
        <p>
        There's no need to worry, as the LEI Partner team has designed the system to allow you to renew your LEI as efficiently as possible.
        </p>
        </br>
        <p>
        Once you have renewed, we'll not need to remind you again.
        </p>
        </br>
        <p>
        Kind regards,
        </p>
        </br>
        <p>
        The LEI Partner Team
        </p>
      </article>`
            : `<article>
          <p>Dear ${fullName},</p>
          </br>
          <p>
          Teie LEI (${leiNumber}) aegub ${expireDuration} päeva pärast. Uuendusprotsessi alustamiseks külastage meie saiti või vajutage lihtsalt <a href="https://stage.leipartner.com/>sia</a>. Kui olete ostnud automaatse uuendamise, saadame teile arve ja uuendame LEI koodi automaatselt.
          </p>
          </br>
          <p>
          Meie kõigi huvides on tagada, et andmed oleksid alati täpsed, uuendamisel saate üle kontrollida ja muuta vajadusel ettevõtte andmeid.
          </p>
          </br>
          <p>
          Pole põhjust muretsemiseks, kuna LEI Partneri meeskond on loonud süsteemi nii, et saaksite oma LEI-d võimalikult lihtsalt uuendada.

          </p>
          </br>
          <p>
          Lugupidamisega
          </p>
          </br>
          <p>
          LEI Partner meeskond
          </p>
        </article>`
        }
      </body>
    </html>
    `;

    return await this.mailService.sendMail({
      to,
      subject: subject,
      from: process.env.MAIL_FROM,
      html: text,
    });
  }

  async sendAgreement(
    file: Express.Multer.File,
    lei: string,
    type: 'internal' | 'external',
    to: string,
  ) {
    const isDev = process.env.APP_MODE === 'Development';
    const subject = { internal: 'Internal', external: 'External' };

    // REVERT IT
    // if (true) {
    await this.mailService.sendMail({
      to: 'endrik@leipartner.com',
      subject: `${subject[type]} transfer - ${lei}`,
      from: process.env.MAIL_FROM,
      html: 'Please check the agreement and proceed from Client',
      attachments: [
        {
          filename: file.originalname,
          content: file.buffer.toString('base64'),
          encoding: 'base64',
          contentType: file.mimetype,
        },
      ],
    });
    return await this.mailService.sendMail({
      to: to,
      subject: `${subject[type]} transfer - ${lei}`,
      from: process.env.MAIL_FROM,
      html: 'Please check the agreement and proceed',
      attachments: [
        {
          filename: file.originalname,
          content: file.buffer.toString('base64'),
          encoding: 'base64',
          contentType: file.mimetype,
        },
      ],
    });
    // }
  }

  async sendRegistrationPassword(email: string, generatedPassword: string) {
    const text = `Hello ${email}, this is your generated password: ${generatedPassword}`;

    return await this.mailService.sendMail({
      to: email,
      subject: 'Registration',
      from: process.env.MAIL_FROM,
      html: text,
    });
  }

  async sendResetPasswordToken(email: string, token: string) {
    const link = `${process.env.PASSWORD_RESET_URL}?token=${token}`;
    const text = `Hello ${email}, click to this link for recovering your password: ${link}`;

    return await this.mailService.sendMail({
      to: email,
      subject: 'Password reset',
      from: process.env.MAIL_FROM,
      text,
    });
  }

  async sendVerificationEmail(email: string, token: string) {
    const link = `${process.env.VERIFY_EMAIL_URL}?token=${token}`;

    const text = `<Hello ${email}, click to this link for verifying your email: ${link}`;

    return await this.mailService.sendMail({
      to: email,
      subject: 'Confirm email',
      from: process.env.MAIL_FROM,
      text,
    });
  }

  async sendOtpCode(email: string, otp: number) {
    const text = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OTP Email</title>
  <style>
    /* Reset styles */
    body, html {
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      font-size: 16px;
      line-height: 1.6;
      background-color: #f4f4f4;
    }
    /* Container */
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      background-color: #f0f8ea;
      border-radius: 10px;
      box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.1);
    }
    /* Header */
    .header {
      text-align: center;
      margin-bottom: 20px;
    }
    .header h1 {
      color: #3d9970;
      font-size: 36px;
      margin: 0;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
    }
    /* Content */
    .content {
      background-color: #ffffff;
      padding: 30px;
      border-radius: 10px;
      border: 2px solid #3d9970;
      box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.1);
    }
    .content p {
      font-size: 20px;
      color: #333;
      margin-bottom: 20px;
    }
    .content strong {
      color: #3d9970;
      font-weight: bold;
    }
    /* Footer */
    .footer {
      text-align: center;
      margin-top: 20px;
    }
    .footer p {
      font-size: 16px;
      color: #888;
      margin: 0;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>OTP Email</h1>
    </div>
    <div class="content">
      <p>Hello <strong>${email}</strong>,</p>
      <p>This is your OTP: <strong>${otp}</strong></p>
      <p>Please keep it confidential and do not share it with anyone.</p>
    </div>
    <div class="footer">
      <p>Thank you for using our service!</p>
    </div>
  </div>
</body>
</html>
`;

    return await this.mailService.sendMail({
      to: email,
      from: process.env.MAIL_FROM,
      subject: 'OTP',
      html: text,
    });
  }

  async sendOrderStatus(
    email: string,
    company: any,
    status: boolean,
    locale: 'en' | 'et',
  ) {
    const text = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Email Template</title>
    <style>
      @import url("https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap");

      body {
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .logo {
        margin-bottom: 78.5px;
        margin-top: 72px;
      }

      h1 {
        color: ${status ? '#01ac6a' : '#dc2626'} ;
        font-size: 25px;
        margin-bottom: 60px;
        font-family: "Plus Jakarta Sans", sans-serif;
      }

      article {
        display: flex;
        flex-direction: column;
        max-width: 560px;
        font-size: 16px;
        line-height: 22.5px;
        font-family: "Inter", sans-serif !important;
      }

      a {
        color: #01ac6a;
        text-decoration: none;
        border-bottom: 1px solid #01ac6a;
      }
    </style>
  </head>
  <body>
    <div class="logo">
      <img src="https://leipartner.com/images/logo.png" alt="LEI Partner Logo" width="172" height="29" style="display:block; border:0;" />
    </div>
    ${
      locale === 'en'
        ? `<h1>Dear ${company?.companyName}!</h1>
    <article>
      <p>
      ${
        status
          ? 'Thank you for ordering from us! We are processing your order and issue the LEI code as soon as possible.'
          : 'An unexpected error has occurred. Please contact us at info@leipartner.com for assistance. We apologize for the inconvenience.'
      }
      </p>

      ${
        status
          ? `<p>${company?.companyNumber} - here should be details what client ordered.</p>`
          : ''
      }
    </article>
    <footer>Leipartner OÜ</footer>`
        : `<h1>Täname tellimuse eest!</h1>
        <h1>Austatud ${company?.companyName}!</h1>
    <article>
      <p>
      
      ${
        status
          ? 'Täname Teid tellimuse eest! Võtame sinu tellimuse töösse ning väljastame LEI koodi nii pea kui võimalik.'
          : 'Tekkis ootamatu viga. Palun võtke meiega ühendust e-posti aadressil info@leipartner.com. Vabandame ebamugavuste pärast.'
      }
      </p>

      ${
        status
          ? `<p>${company?.companyNumber} - siin peaksid olema üksikasjad, mida klient tellis.</p>`
          : ''
      }
    </article>
    <footer>Leipartner OÜ</footer>`
    }
  </body>
</html>
`;

    await this.mailService.sendMail({
      to: 'endrik@leipartner.com',
      from: process.env.MAIL_FROM,
      subject: `Order ${status ? 'Confirmation' : 'Error'} from Client`,
      html: text,
    });

    return await this.mailService.sendMail({
      to: email,
      from: process.env.MAIL_FROM,
      subject: `Order ${status ? 'Confirmation' : 'Error'}`,
      html: text,
    });
  }

  // async sendInvoice(email: string, order: Order) {
  //   const yearNumber = { 1: 'One', 3: 'Three', 5: 'Five' };

  //   const { invoice } = order;

  //   const vatPercentage = Number(invoice.vatPercentage);
  //   ``;

  //   const text = `
  //   <!DOCTYPE html>
  //   <html lang="en">
  //     <head>
  //       <meta charset="UTF-8" />
  //       <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  //       <title>Invoice</title>
  //       <style>
  //         body {
  //           font-family: Arial, sans-serif;
  //           margin: 20px;
  //         }
  //         .invoice-container {
  //           max-width: 600px;
  //           margin: auto;
  //           border: 1px solid #ddd;
  //           padding: 20px;
  //           border-radius: 8px;
  //           box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  //         }
  //         .header {
  //           text-align: center;
  //           padding: 20px 0;
  //         }
  //         .header img {
  //           max-width: 150px;
  //         }
  //         .details,
  //         .items,
  //         .footer {
  //           margin-top: 20px;
  //         }
  //         .details table,
  //         .items table {
  //           width: 100%;
  //           border-collapse: collapse;
  //         }

  //         .details table {
  //           background: #eee;
  //           border-radius: 10px;
  //         }

  //         .details table td {
  //           padding: 8px;
  //           text-align: left;
  //         }

  //         .items table td,
  //         .items table th {
  //           border: 1px solid #ddd;
  //           padding: 8px;
  //           text-align: left;
  //         }

  //         .borderless td {
  //           border: none !important;
  //         }

  //         .separator {
  //           width: 100%;
  //           height: 1px;
  //           border-bottom: 1px solid #ddd;
  //           margin: 30px 0;
  //         }

  //         .footer {
  //           text-align: center;
  //           font-size: 12px;
  //           color: #888;
  //         }
  //       </style>
  //     </head>
  //     <body>
  //       <div class="invoice-container">
  //         <div class="header">
  //         <div class="logo">
  //           <img src="https://leipartner.com/images/logo.png" alt="LEI Partner Logo" width="172" height="29" style="display:block; border:0;" />
  //         </div>
  //         </div>

  //         <div class="details">
  //           <table>
  //             <tr>
  //               <td><strong>Date:</strong> ${new Date().toLocaleDateString(
  //                 'az-AZ',
  //                 {
  //                   day: '2-digit',
  //                   month: '2-digit',
  //                   year: 'numeric',
  //                 },
  //               )}</td>
  //               <td><strong>Invoice No:</strong> ${invoice.invoiceNumber}</td>
  //             </tr>
  //             <tr>
  //               <td><strong>Client:</strong> ${order.lei.companyName}</td>
  //               <td><strong>Paid:</strong> ${new Date(
  //                 invoice.createdAt,
  //               ).toLocaleDateString('az-AZ', {
  //                 day: '2-digit',
  //                 month: '2-digit',
  //                 year: 'numeric',
  //               })}</td>
  //             </tr>
  //           </table>
  //         </div>

  //         <div class="items">
  //           <table>
  //             <thead>
  //               <tr>
  //                 <th>Item</th>
  //                 <th>Price</th>
  //                 <th>VAT</th>
  //                 <th>Total</th>
  //               </tr>
  //             </thead>
  //             <tbody>
  //               <tr>
  //                 <td>${yearNumber?.[order.item.duration]} Year${
  //     order.item.duration !== 1 ? 's' : ''
  //   } Subscription</td>
  //                 <td>${invoice.totalAmount} EUR</td>
  //                 <td>${(invoice.totalAmount * vatPercentage) / 100} EUR</td>
  //                 <td>${(
  //                   (invoice.totalAmount * (100 + vatPercentage)) /
  //                   100
  //                 ).toFixed(2)} EUR</td>
  //               </tr>
  //               ${
  //                 invoice.fastTrackFee
  //                   ? `<tr>
  //                 <td>Fast Track Fee</td>
  //                 <td>${invoice.fastTrackFee} EUR</td>
  //                 <td>${(invoice.fastTrackFee * vatPercentage) / 100} EUR</td>
  //                 <td>${(
  //                   (invoice.fastTrackFee * (100 + vatPercentage)) /
  //                   100
  //                 ).toFixed(2)} EUR</td>

  //               </tr>`
  //                   : ''
  //               }
  //               <tr class="borderless">
  //                 <td></td>
  //                 <td></td>
  //                 <td></td>
  //                 <td>${invoice.grandTotal} EUR</td>
  //               </tr>
  //             </tbody>
  //           </table>
  //         </div>

  //         <div class="separator"></div>

  //         <div class="footer">
  //           <p>LEIPARTNER OÜ</p>
  //           <p>Männi tee 13a, Haaslava, Tartumaa, Eesti</p>
  //           <p>IBAN: EE862200221088473852 | SWIFT: HABAEE2X</p>
  //         </div>
  //       </div>
  //     </body>
  //   </html>
  //   `;

  //   await this.mailService.sendMail({
  //     to: "endrik@leipartner.com",
  //     from: process.env.MAIL_FROM,
  //     subject: `Order Invoice from a client`,
  //     html: text,
  //   })

  //   return await this.mailService.sendMail({
  //     to: email,
  //     from: process.env.MAIL_FROM,
  //     subject: `Order Invoice`,
  //     html: text,
  //   });
  // }
  async sendInvoice(email: string, order: Order, isPaid: boolean = true) {
    const yearNumber = { 1: 'One', 3: 'Three', 5: 'Five' };
    const { invoice } = order;
    const vatPercentage = Number(invoice?.vatPercentage ?? 0);

    const text = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Invoice</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 20px;
          }
          .invoice-container {
            max-width: 600px;
            margin: auto;
            border: 1px solid #ddd;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
          }
          .header {
            text-align: center;
            padding: 20px 0;
          }
          .header img {
            max-width: 150px;
          }
          .details,
          .items,
          .footer {
            margin-top: 20px;
          }
          .details table,
          .items table {
            width: 100%;
            border-collapse: collapse;
          }
    
          .details table {
            background: #eee;
            border-radius: 10px;
          }
    
          .details table td {
            padding: 8px;
            text-align: left;
          }
    
          .items table td,
          .items table th {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
          }
    
          .borderless td {
            border: none !important;
          }
    
          .separator {
            width: 100%;
            height: 1px;
            border-bottom: 1px solid #ddd;
            margin: 30px 0;
          }
    
          .footer {
            text-align: center;
            font-size: 12px;
            color: #888;
          }
        </style>
      </head>
      <body>
        <div class="invoice-container">
          <div class="header">
          <div class="logo">
            <img src="https://leipartner.com/images/logo.png" alt="LEI Partner Logo" width="172" height="29" style="display:block; border:0;" />
          </div>
          </div>
    
          <div class="details">
            <table>
              <tr>
                <td><strong>Date:</strong> ${new Date().toLocaleDateString(
                  'az-AZ',
                  {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                  },
                )}</td>
                <td><strong>Invoice No:</strong> ${invoice.invoiceNumber}</td>
              </tr>
              <tr>
                <td><strong>Client:</strong> ${order.lei.companyName}</td>
                <td><strong>Paid:</strong> ${new Date(
                  invoice.createdAt,
                ).toLocaleDateString('az-AZ', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                })}</td>
              </tr>
            </table>
          </div>
    
          <div class="items">
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Price</th>
                  <th>VAT</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>${yearNumber?.[order.item.duration]} Year${
      order.item.duration !== 1 ? 's' : ''
    } Subscription</td>
                  <td>${invoice.totalAmount} EUR</td>
                  <td>${(invoice.totalAmount * vatPercentage) / 100} EUR</td>
                  <td>${(
                    (invoice.totalAmount * (100 + vatPercentage)) /
                    100
                  ).toFixed(2)} EUR</td>
                </tr>
                ${
                  invoice.fastTrackFee
                    ? `<tr>
                  <td>Fast Track Fee</td>
                  <td>${invoice.fastTrackFee} EUR</td>
                  <td>${(invoice.fastTrackFee * vatPercentage) / 100} EUR</td>
                  <td>${(
                    (invoice.fastTrackFee * (100 + vatPercentage)) /
                    100
                  ).toFixed(2)} EUR</td>

                </tr>`
                    : ''
                }
                <tr class="borderless">
                  <td></td>
                  <td></td>
                  <td></td>
                  <td>${invoice.grandTotal} EUR</td>
                </tr>
              </tbody>
            </table>
          </div>
    
          <div class="separator"></div>
    
          <div class="footer">
            <p>LEIPARTNER OÜ</p>
            <p>Männi tee 13a, Haaslava, Tartumaa, Eesti</p>
            <p>IBAN: EE862200221088473852 | SWIFT: HABAEE2X</p>
          </div>
        </div>
      </body>
    </html>
    `;

    const content = `<!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Email Template</title>
        <style>
          @import url("https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap");
    
          body {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
    
          article {
            display: flex;
            flex-direction: column;
            max-width: 560px;
            font-size: 16px;
            line-height: 22.5px;
            font-family: "Inter", sans-serif !important;
          }
    
          a {
            color: #01ac6a;
            text-decoration: none;
            border-bottom: 1px solid #01ac6a;
          }
        </style>
      </head>
      <body>
        <article>${
          order.type === OrderTypeEnum.CREATE
            ? order.locale === 'en'
              ? '<p>Thank you for ordering from us!</p><p>An invoice has been attached and we are waiting for its payment, after which we will start applying for an LEI code and send you a confirmation letter when the LEI has been issued.</p>'
              : '<p>Täname Teid tellimuse eest!</p><p>Kirjale on lisatud arve ja ootame selle tasumist, misjärel hakkame taotlema LEI koodi ja saadame Sulle kinnituskirja kui LEI on väljastatud.</p>'
            : order.locale === 'en'
            ? '<p>Thank you for ordering from us!</p><p>An invoice has been attached and we are waiting for its payment, after which we will start renewing for an LEI code and send you a confirmation letter when the LEI has been renewed.</p>'
            : '<p>Täname Teid tellimuse eest!</p><p>Kirjale on lisatud arve ja ootame selle tasumist, misjärel alustame LEI koodi uuendamisega ja saadame Sulle kinnituskirja kui LEI on uuendatud.</p>'
        }</article>
     
      </body>
    </html>`;

    // Step 1: Prepare data for the .hbs template
    const data = {
      invoiceDate: new Date().toLocaleDateString('et-EE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
      paidDate: new Date(invoice.createdAt).toLocaleDateString('et-EE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
      invoiceNumber: invoice.invoiceNumber,
      clientName: order.lei.companyName,
      companyId: order.lei.companyId,
      address: order.lei.companyAddress,
      subscriptionLabel: `${yearNumber?.[order.item.duration]} Year${
        order.item.duration !== 1 ? 's' : ''
      } Subscription`,
      subscriptionPrice: Number(invoice.totalAmount).toFixed(2),
      subscriptionVAT: ((invoice.totalAmount * vatPercentage) / 100).toFixed(2),
      subscriptionTotal: (
        (invoice.totalAmount * (100 + vatPercentage)) /
        100
      ).toFixed(2),
      fastTrackFee: invoice.fastTrackFee ?? 0,
      fastTrackVAT: invoice.fastTrackFee
        ? ((invoice.fastTrackFee * vatPercentage) / 100).toFixed(2)
        : 0,
      fastTrackTotal: invoice.fastTrackFee
        ? ((invoice.fastTrackFee * (100 + vatPercentage)) / 100).toFixed(2)
        : 0,
      totalAmount: (invoice.grandTotal - invoice.vatAmount).toFixed(2),
      vatPercentage,
      totalVAT: Number(invoice.vatAmount).toFixed(2),
      grandTotal: Number(invoice.grandTotal).toFixed(2),
      isPaid,
    };

    // Step 2: Compile the Handlebars template
    const templatePath = path.join(
      __dirname,
      '..',
      '..',
      'templates',
      'invoice.hbs',
    );
    const templateHtml = fs.readFileSync(templatePath, 'utf8');
    const template = handlebars.compile(templateHtml);
    const renderedHtml = template(data);

    // Step 3: Convert to PDF using Puppeteer
    // const browser = await puppeteer.launch({
    //   headless: false,
    //   executablePath: '/usr/bin/chromium',
    //   args: ['--no-sandbox', '--disable-setuid-sandbox'],
    // });
    // const page = await browser.newPage();
    // await page.setContent(renderedHtml, { waitUntil: 'domcontentloaded' });

    // const pdfBuffer = await page.pdf({
    //   format: 'A4',
    //   printBackground: true,
    // });

    // await browser.close();

    pdf
      .create(text, {
        format: 'A4',
        border: { top: '20px', right: '20px', bottom: '20px', left: '20px' },
      })
      .toBuffer(async (err, buffer) => {
        if (err) {
          return console.error('Error creating PDF:', err);
        }

        await this.mailService.sendMail({
          to: email,
          from: process.env.MAIL_FROM,
          subject: `Order Invoice`,
          html: text,
          attachments: [
            {
              filename: 'invoice.pdf',
              content: buffer,
              contentType: 'application/pdf',
            },
          ],
          ...(!isPaid && { html: content }),
        });

        return await this.mailService.sendMail({
          to: 'endrik@leipartner.com',
          from: process.env.MAIL_FROM,
          subject: `Order Invoice from a client`,
          html: text,
          attachments: [
            {
              filename: 'invoice.pdf',
              content: buffer,
              contentType: 'application/pdf',
            },
          ],
          ...(!isPaid && { html: content }),
        });
      });
  }
}
