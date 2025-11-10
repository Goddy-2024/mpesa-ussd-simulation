# MPESA USSD SIMULATION
This codebase is a basic representation of how the MPESA USSD works, from the client Entering the shortcode -> Accessing a session -> till the whole process is done, The simulation utilizes the following resources:
- **ExpressJS Server**- As the webhook backend that holds the whole logic
- **Africa's Talking cloud API** - As the API sending requests to the backend,
- **Africas Talking Simulator** - As the client accessing the USSD services 
- **ngrok** - tunnels your localy hosted server to the public.
## Getting Started
Are you a student seeking to learn more about the USSD(Unstructured Supplimentary Service Data) technology and how It helps the community access remote services even without internet access. To get started with this project you need to know the Flow of processes:
### END USER FLOW
- User dials the USSD CODE: → A menu is displayed with a list of options:
- The User then selects an option(e.g 1) → The page selected displays
- The user makes selections till he/she achieves the desired goal, on timeout the flow terminates

**Before writing code:**
Draft a small table showing how you’ll map input to paths for landingPage and sendMoney.main.
Something like this:

| **Current Page**                | **Input**                      | **Next Page**                         |
|------------------------------|----------------------------|------------------------------------|
| landingPage                  | landingPage                | landingPage                        |
| sendMoney.main               | userEntersPhoneNumber       | toMpesa.step1                      |
| sendMoney.main               | userEntersAmount            | toMpesa.step2                      |
| sendMoney.main               | userEntersPIN               | toMpesa.step3                      |
| toMpesa.step1                | userEntersPhoneNumber       | toMpesa.step2                      |
| toMpesa.step2                | userEntersAmount            | toMpesa.step3                      |
| toMpesa.step3                | userEntersPIN               | toMpesa.confirm                    |
| toMpesa.confirm              | 1                          | toMpesa.success                    |
| toMpesa.success              | 00                         | sendMoney.main                     |
| toOtherNetwork.step1         | userEntersPhoneNumber       | toOtherNetwork.step2               |
| toOtherNetwork.step2         | userEntersAmount            | toOtherNetwork.step3               |
| toOtherNetwork.step3         | userEntersPIN               | toOtherNetwork.success             |
| toOtherNetwork.success       | 00                         | sendMoney.main                     |
| withdrawCash.main            | userEntersAgentNumber       | fromAgent.step1                    |
| withdrawCash.main            | userEntersATMID             | fromATM.step1                      |
| fromAgent.step1              | userEntersAgentNumber       | fromAgent.step2                    |
| fromAgent.step2              | userEntersAmount            | fromAgent.step3                    |
| fromAgent.step3              | userEntersPIN               | fromAgent.confirm                  |
| fromAgent.confirm            | 1                          | fromAgent.success                  |
| fromAgent.success            | 00                         | withdrawCash.main                  |
| fromATM.step1                | userEntersATMID             | fromATM.step2                      |
| fromATM.step2                | userEntersAmount            | fromATM.step3                      |
| fromATM.step3                | userEntersPIN               | fromATM.success                    |
| fromATM.success              | 00                         | withdrawCash.main                  |
| buyAirtime.main              | 1                          | buyAirtime.myPhone.step1           |
| buyAirtime.main              | 2                          | buyAirtime.otherPhone.step1        |
| buyAirtime.myPhone.step1     | userEntersAmount            | buyAirtime.myPhone.step2           |
| buyAirtime.myPhone.step2     | userEntersPIN               | buyAirtime.myPhone.success         |
| buyAirtime.otherPhone.step1  | userEntersPhoneNumber       | buyAirtime.otherPhone.step2        |
| buyAirtime.otherPhone.step2  | userEntersAmount            | buyAirtime.otherPhone.step3        |
| buyAirtime.otherPhone.step3  | userEntersPIN               | buyAirtime.otherPhone.success      |
| loansAndSavings.main         | 1                          | loansAndSavings.fulizaMpesa.main   |
| loansAndSavings.main         | 2                          | loansAndSavings.mshwari.main       |
| loansAndSavings.main         | 3                          | loansAndSavings.kcbMpesa.main      |
| loansAndSavings.fulizaMpesa.main | 00                     | loansAndSavings.main               |
| loansAndSavings.mshwari.main | 00                         | loansAndSavings.main               |
| loansAndSavings.kcbMpesa.main| 00                         | loansAndSavings.main               |
| financialServices.main       | 00                         | landingPage                        |
| lipaNaMpesa.main             | 1                          | lipaNaMpesa.payBill.step1          |
| lipaNaMpesa.main             | 2                          | lipaNaMpesa.buyGoods.step1         |
| lipaNaMpesa.payBill.step1    | userEntersPaybill           | lipaNaMpesa.payBill.step2          |
| lipaNaMpesa.payBill.step2    | userEntersAccountNumber     | lipaNaMpesa.payBill.step3          |
| lipaNaMpesa.payBill.step3    | userEntersAmount            | lipaNaMpesa.payBill.step4          |
| lipaNaMpesa.payBill.step4    | userEntersPIN               | lipaNaMpesa.payBill.confirm        |
| lipaNaMpesa.payBill.confirm  | 00                         | lipaNaMpesa.main                   |
| lipaNaMpesa.buyGoods.step1   | userEntersTillNumber        | lipaNaMpesa.buyGoods.step2         |
| lipaNaMpesa.buyGoods.step2   | userEntersAmount            | lipaNaMpesa.buyGoods.step3         |
| lipaNaMpesa.buyGoods.step3   | userEntersPIN               | lipaNaMpesa.buyGoods.confirm       |
| lipaNaMpesa.buyGoods.confirm | 00                         | lipaNaMpesa.main                   |
| myAccount.main               | 00                         | landingPage                        |
| pochiLaBiashara.main         | 00                         | landingPage                        |
| mpesaRatiba.main             | 00                         | landingPage                        |
| landingPage                  | END                         | —                                  |

After drafting the table now you have diagramatic memory of what is going on, You'll then set up your project:
- Clone the repository
```bash 
git clone https://github.com/Goddy-2024/mpesa-ussd-simulation.git

cd mpesa-ussd-simulation 
```
- Install the required dependencies and spin the backend webhook
```bash
pnpm install

pnpm run dev
```
- Install ngrok on your local machine, Get the install insructions from the official ngrok documentation:
```bash
https://ngrok.com/download/linux
```
- after installation, copy the URL to your ,locally hosted server and tunnel it with Ngrok to the web
- Go to Africas talking and create an account:
```bash
https://account.africastalking.com/

```
- After creating an account, go to `Create a sandbox app` and click the `USSD` option. 
- Copy the Url in Ngrok and place it at the `Enter Callback URL` field, choose a `SERVICE CODE ` and you are all set
- Go to the Africas talking simulator:
```bash
https://developers.africastalking.com/simulator/
```
Test your workflow and you are all done


 # License
MIT License © 2025 Godswill

