// server.js
const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

app.post('/verify-payment', async (req, res) => {
  const { reference } = req.body;

  try {
    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.sk_live_93aa5034be6e8943fa8a17e4e9c642767d009662}`, 
        },
      }
    );

    console.log("Paystack response:", response.data);

    if (response.data.status && response.data.data.status === 'success') {
      return res.status(200).json({
        message: 'Payment verified',
        data: response.data.data,
      });
    } else {
      return res.status(400).json({
        message: 'Payment verification failed',
        data: response.data.data,  // add this so you can debug
      });
    }

  } catch (error) {
    console.error('Verification error:', error.response?.data || error.message);
    return res.status(500).json({
      message: 'Verification error',
      error: error.response?.data || error.message,
    });
  }
});
