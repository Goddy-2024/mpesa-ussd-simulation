// config/pages.js
export const mpesaPages = {
  landingPage: `00 Fuliza M-PESA
1 Send Money
2 Withdraw Cash
3 Buy Airtime
4 Loans and Savings
5 Financial Services
6 Lipa na M-PESA
7 My Account
8 Pochi la Biashara
9 MPESA Ratiba
98 MORE`,

  lastPage: `11 My M-PESA Offer
12 My Nominated Beneficiary

0: Back`,

  sendMoney: {
    main: `Send Money
1 To M-PESA
2 To Other Network
00 Home`,
    toMpesa: {
      step1: `Enter Phone Number`,
      step2: `Enter Amount`,
      step3: `Enter M-PESA PIN`,
      confirm: (phone, amount) =>
        `Send Ksh ${amount} to ${phone}?\n1. Confirm\n2. Cancel`,
      success: `Transaction successful.\n1 Send again\n2 Main Menu`,
    },
  },

  withdrawCash: {
    main: `Withdraw Cash
1 From Agent
2 From ATM
00 Home`,
  },

  buyAirtime: {
    main: `Buy Airtime
1 My Phone
2 Other Phone
00 Home`,
  },

  loansAndSavings: {
    main: `Loans and Savings
1 Fuliza M-PESA
2 M-Shwari
3 KCB M-PESA
00 Home`,
  },

  promptPIN: `Enter your M-PESA PIN`,
  errorPage: `The details you entered did not match. Try again.\n1 Retry\n2 Exit`,
};
